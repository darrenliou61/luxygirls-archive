#!/usr/bin/env node
/**
 * Review-only FURUKE photoshoot metadata extractor.
 * Reads existing photoshoot records, fetches their public pages, and writes
 * furuke-photoshoot-audit.json. It NEVER edits works.json automatically.
 */
import fs from "node:fs/promises";

const inputFile = "works.json";
const outputFile = "furuke-photoshoot-audit.json";
const works = JSON.parse(await fs.readFile(inputFile, "utf8"));
if (!Array.isArray(works)) throw new Error("works.json must be an array.");

function decode(value = "") {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function attr(tag, name) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp("\\b" + escaped + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return decode(match ? (match[1] ?? match[2] ?? match[3] ?? "") : "");
}
function meta(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const name = (attr(tag, "property") || attr(tag, "name") || attr(tag, "itemprop")).toLowerCase();
    if (name === key.toLowerCase()) return attr(tag, "content");
  }
  return "";
}
function cleanText(value) {
  return decode(value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim());
}
function extractTitle(html) {
  return meta(html, "og:title") ||
    cleanText((html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/i) || [])[0] || "") ||
    cleanText((html.match(/<title\b[^>]*>[\s\S]*?<\/title>/i) || [])[0] || "");
}
function extractDate(html) {
  const candidates = [
    meta(html, "article:published_time"),
    meta(html, "datePublished"),
    attr((html.match(/<time\b[^>]*>/i) || [""])[0], "datetime")
  ].filter(Boolean);
  const text = cleanText(html);
  const visible = text.match(/20\d{2}[./年-]\s?\d{1,2}[./月-]\s?\d{1,2}日?/);
  if (visible) candidates.push(visible[0]);
  for (const candidate of candidates) {
    const match = candidate.match(/(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})/);
    if (match) return `${match[1]}-${match[2].padStart(2,"0")}-${match[3].padStart(2,"0")}`;
  }
  return "";
}
function imageFromSrcset(value) {
  if (!value) return "";
  const choices = value.split(",").map(part => part.trim().split(/\s+/)[0]).filter(Boolean);
  return choices.at(-1) || "";
}
function extractFirstArticleImage(html) {
  const article = (html.match(/<(?:article|main)\b[^>]*>[\s\S]*?<\/(?:article|main)>/i) || [html])[0];
  const images = article.match(/<img\b[^>]*>/gi) || [];
  for (const tag of images) {
    const url = attr(tag, "data-original") || attr(tag, "data-src") ||
      attr(tag, "data-lazy-src") || imageFromSrcset(attr(tag, "srcset")) || attr(tag, "src");
    if (!url || /avatar|logo|icon|emoji|placeholder/i.test(url)) continue;
    try {
      const absolute = new URL(url, "https://www.furuke.com/").href;
      if (/^https:\/\//i.test(absolute)) return absolute;
    } catch {}
  }
  const og = meta(html, "og:image");
  if (og) {
    try { return new URL(og, "https://www.furuke.com/").href; } catch {}
  }
  return "";
}

const targets = works.filter(record =>
  record.type === "photoshoot" &&
  Array.isArray(record.sources) &&
  record.sources.some(url => {
    try { return new URL(url).hostname.replace(/^www\./, "") === "furuke.com"; }
    catch { return false; }
  })
);
const results = [];
for (const record of targets) {
  const url = record.sources.find(value => {
    try { return new URL(value).hostname.replace(/^www\./, "") === "furuke.com"; }
    catch { return false; }
  });
  const result = {
    recordId: record.id,
    memberIds: record.memberIds || [],
    sourceUrl: url,
    current: { title: record.title || "", date: record.date || "", image: record.image || "" },
    extracted: { title: "", date: "", firstImage: "" },
    status: "pending",
    error: ""
  };
  try {
    const response = await fetch(url, {
      headers: { "user-agent": "Mozilla/5.0 (compatible; LuxyGirlsArchiveMetadataAudit/1.0)" },
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    result.extracted.title = extractTitle(html);
    result.extracted.date = extractDate(html);
    result.extracted.firstImage = extractFirstArticleImage(html);
    result.status = result.extracted.title || result.extracted.date || result.extracted.firstImage ? "extracted-needs-review" : "no-metadata-found";
  } catch (error) {
    result.status = "fetch-failed";
    result.error = error.message;
  }
  results.push(result);
}
const report = {
  generatedAt: new Date().toISOString(),
  purpose: "Review-only extraction test. Extracted metadata is not written back to works.json.",
  source: "FURUKE",
  testedMember: "shirley_01_12",
  recordCount: results.length,
  extractedCount: results.filter(x => x.status === "extracted-needs-review").length,
  failedCount: results.filter(x => x.status === "fetch-failed").length,
  records: results
};
await fs.writeFile(outputFile, JSON.stringify(report, null, 2) + "\n", "utf8");
console.log(`Wrote ${outputFile}: ${report.extractedCount}/${report.recordCount} pages returned metadata; ${report.failedCount} fetch failures.`);

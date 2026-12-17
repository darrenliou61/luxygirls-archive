#!/usr/bin/env node
/**
 * Review-only FURUKE Open Graph metadata audit.
 * Dynamically scans every works.json record and every source URL hosted on furuke.com.
 * It never edits works.json; extracted metadata is written to the review report only.
 * Title: og:title with only the leading "Furuke |" site prefix removed.
 * Cover: og:image, without substituting an arbitrary in-page image.
 * Date: published-time metadata first, then structured data / time tag / visible date.
 */
import fs from "node:fs/promises";

const inputFile = "works.json";
const outputFile = "furuke-photoshoot-audit.json";
const works = JSON.parse(await fs.readFile(inputFile, "utf8"));
if (!Array.isArray(works)) throw new Error("works.json must be an array.");

function isFurukeURL(value) {
  const match = String(value || "").match(/^https?:\/\/([^/:?#]+)/i);
  if (!match) return false;
  const hostname = match[1].toLowerCase().replace(/^www\./, "");
  return hostname === "furuke.com" || hostname.endsWith(".furuke.com");
}
function decode(value = "") {
  return value
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function attr(tag, name) {
  const escaped = name.replace(/[.*+?^\u0024{}()|[\]\\]/g, "\\$&");
  const match = tag.match(new RegExp("\\b" + escaped + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return decode(match ? (match[1] ?? match[2] ?? match[3] ?? "") : "");
}
function meta(html, key) {
  const tags = html.match(/<meta\\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const property = (attr(tag, "property") || attr(tag, "name") || attr(tag, "itemprop")).toLowerCase();
    if (property === key.toLowerCase()) return attr(tag, "content");
  }
  return "";
}
function normalizeTitle(value) {
  return decode(value).replace(/^\\s*Furuke\\s*\\|\\s*/i, "").trim();
}
function normalizeDate(value) {
  const match = String(value || "").match(/(20\\d{2})[-/.年](\\d{1,2})[-/.月](\\d{1,2})/);
  return match ? `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}` : "";
}
function extractDate(html) {
  const metaDates = [
    meta(html, "article:published_time"),
    meta(html, "og:published_time"),
    meta(html, "datePublished")
  ];
  for (const value of metaDates) {
    const date = normalizeDate(value);
    if (date) return date;
  }

  const jsonLdBlocks = html.match(/<script\\b[^>]*type=["']application\\/ld\\+json["'][^>]*>[\\s\\S]*?<\\/script>/gi) || [];
  for (const block of jsonLdBlocks) {
    const raw = block.replace(/^<[\\s\\S]*?>/, "").replace(/<\\/script>$/i, "");
    try {
      const parsed = JSON.parse(raw);
      const stack = Array.isArray(parsed) ? [...parsed] : [parsed];
      while (stack.length) {
        const item = stack.pop();
        if (!item || typeof item !== "object") continue;
        if (item.datePublished) {
          const date = normalizeDate(item.datePublished);
          if (date) return date;
        }
        stack.push(...Object.values(item).filter(value => value && typeof value === "object"));
      }
    } catch { /* Ignore malformed JSON-LD and continue with other date sources. */ }
  }

  const timeTag = (html.match(/<time\\b[^>]*>/i) || [""])[0];
  const timeDate = normalizeDate(attr(timeTag, "datetime"));
  if (timeDate) return timeDate;

  const visible = html.replace(/<[^>]*>/g, " ").replace(/\\s+/g, " ")
    .match(/20\\d{2}[./年-]\\s?\\d{1,2}[./月-]\\s?\\d{1,2}日?/);
  return visible ? normalizeDate(visible[0]) : "";
}

const targets = works.flatMap(record =>
  (Array.isArray(record.sources) ? record.sources : [])
    .filter(isFurukeURL)
    .map(sourceUrl => ({ record, sourceUrl }))
);
const results = [];
for (const { record, sourceUrl } of targets) {
  const result = {
    recordId: record.id || "",
    memberIds: record.memberIds || [],
    sourceUrl,
    current: { title: record.title || "", date: record.date || "", image: record.image || "" },
    extracted: { title: "", date: "", cover: "" },
    checks: { title: "not-tested", date: "not-tested", cover: "not-tested" },
    status: "pending",
    error: ""
  };

  try {
    const response = await fetch(sourceUrl, {
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; LuxyGirlsArchiveMetadataAudit/1.2)",
        "accept": "text/html,application/xhtml+xml"
      },
      redirect: "follow",
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();

    result.extracted.title = normalizeTitle(meta(html, "og:title"));
    result.extracted.date = extractDate(html);
    result.extracted.cover = meta(html, "og:image");

    result.checks.title = result.extracted.title ? "extracted" : "missing";
    result.checks.date = result.extracted.date ? "extracted" : "missing";
    result.checks.cover = result.extracted.cover ? "extracted" : "missing";
    result.status = Object.values(result.checks).every(value => value === "extracted")
      ? "complete-needs-review"
      : "partial-needs-review";
  } catch (error) {
    result.status = "fetch-failed";
    result.error = error?.message || String(error);
  }
  results.push(result);
}

const completeCount = results.filter(item => item.status === "complete-needs-review").length;
const report = {
  generatedAt: new Date().toISOString(),
  purpose: "Dynamic review-only audit of every FURUKE source URL found in works.json. Extracted metadata is not written back to works.json.",
  source: "FURUKE Open Graph",
  selection: {
    worksScanned: works.length,
    furukeSourceCount: targets.length,
    uniqueFurukeURLCount: new Set(targets.map(item => item.sourceUrl)).size,
    rule: "Scan every record.sources URL whose hostname is furuke.com or any subdomain of furuke.com; no fixed record IDs or image path patterns."
  },
  rules: {
    title: "og:title; remove only the leading 'Furuke |' prefix.",
    cover: "og:image; preserve the complete content URL exactly; do not replace with the first arbitrary page image.",
    date: "article:published_time / og:published_time / datePublished, then JSON-LD, time[datetime], visible date."
  },
  recordCount: results.length,
  completeCount,
  failedCount: results.filter(item => item.status === "fetch-failed").length,
  records: results
};
await fs.writeFile(outputFile, JSON.stringify(report, null, 2) + "\\n", "utf8");
console.log(`Wrote ${outputFile}: ${completeCount}/${report.recordCount} FURUKE source records have title, date and og:image; ${report.failedCount} fetch failures. Scanned ${works.length} works.`);

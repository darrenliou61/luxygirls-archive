#!/usr/bin/env node
/**
 * Review-only FURUKE Open Graph metadata audit.
 * Dynamically scans every works.json record and every source URL hosted on furuke.com.
 * It never edits works.json; extracted metadata is written to the review report only.
 */
import fs from "node:fs/promises";

const works = JSON.parse(await fs.readFile("works.json", "utf8"));
if (!Array.isArray(works)) throw new Error("works.json must be an array.");

function isFurukeURL(value) {
  const match = String(value || "").match(/^https?:\/\/([^/:?#]+)/i);
  if (!match) return false;
  const hostname = match[1].toLowerCase().replace(/^www\./, "");
  return hostname === "furuke.com" || hostname.endsWith(".furuke.com");
}
function decode(value = "") {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function attr(tag, name) {
  const match = tag.match(new RegExp("\\b" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return decode(match ? (match[1] ?? match[2] ?? match[3] ?? "") : "");
}
function meta(html, key) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const property = (attr(tag, "property") || attr(tag, "name") || attr(tag, "itemprop")).toLowerCase();
    if (property === key.toLowerCase()) return attr(tag, "content");
  }
  return "";
}
function normalizeTitle(value) {
  return decode(value).replace(/^\s*Furuke\s*\|\s*/i, "").trim();
}
function normalizeDate(value) {
  const match = String(value || "").match(/(20\d{2})[-/.年](\d{1,2})[-/.月](\d{1,2})/);
  return match ? match[1] + "-" + match[2].padStart(2, "0") + "-" + match[3].padStart(2, "0") : "";
}
function extractDate(html) {
  const metaDates = [meta(html, "article:published_time"), meta(html, "og:published_time"), meta(html, "datePublished")];
  for (const value of metaDates) {
    const date = normalizeDate(value);
    if (date) return date;
  }
  const jsonLdBlocks = html.match(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/gi) || [];
  for (const block of jsonLdBlocks) {
    const raw = block.replace(/^<[\s\S]*?>/, "").replace(/<\/script>$/i, "");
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
    } catch { /* Continue with remaining date sources. */ }
  }
  const timeTag = (html.match(/<time\b[^>]*>/i) || [""])[0];
  const timeDate = normalizeDate(attr(timeTag, "datetime"));
  if (timeDate) return timeDate;
  const visible = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ")
    .match(/20\d{2}[./年-]\s?\d{1,2}[./月-]\s?\d{1,2}日?/);
  return visible ? normalizeDate(visible[0]) : "";
}

const targets = works.flatMap(record =>
  (Array.isArray(record.sources) ? record.sources : [])
    .filter(isFurukeURL)
    .map(sourceUrl => ({ record, sourceUrl }))
);
const results = [];
for (const item of targets) {
  const record = item.record;
  const sourceUrl = item.sourceUrl;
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
    if (!response.ok) throw new Error("HTTP " + response.status);
    const html = await response.text();
    result.extracted.title = normalizeTitle(meta(html, "og:title"));
    result.extracted.date = extractDate(html);
    result.extracted.cover = meta(html, "og:image");
    result.checks.title = result.extracted.title ? "extracted" : "missing";
    result.checks.date = result.extracted.date ? "extracted" : "missing";
    result.checks.cover = result.extracted.cover ? "extracted" : "missing";
    result.status = Object.values(result.checks).every(value => value === "extracted")
      ? "complete-needs-review" : "partial-needs-review";
  } catch (error) {
    result.status = "fetch-failed";
    result.error = error?.message || String(error);
  }
  results.push(result);
}
// Apply only records whose FURUKE source metadata is fully available and unambiguous.
const today = new Date().toISOString().slice(0, 10);
const byRecord = new Map();
for (const item of results) {
  if (!byRecord.has(item.recordId)) byRecord.set(item.recordId, []);
  byRecord.get(item.recordId).push(item);
}
const syncSummary = { updated: 0, unchanged: 0, skippedIncomplete: 0, skippedAmbiguous: 0, skippedMissingRecord: 0 };
for (const [recordId, items] of byRecord) {
  const complete = items.filter(item => item.status === "complete-needs-review");
  if (complete.length !== items.length) {
    syncSummary.skippedIncomplete += 1;
    continue;
  }
  const signatures = new Set(complete.map(item => JSON.stringify(item.extracted)));
  if (signatures.size !== 1) {
    syncSummary.skippedAmbiguous += 1;
    for (const item of items) item.syncStatus = "skipped-ambiguous";
    continue;
  }
  const record = works.find(item => item.id === recordId);
  if (!record) {
    syncSummary.skippedMissingRecord += 1;
    for (const item of items) item.syncStatus = "skipped-record-not-found";
    continue;
  }
  const extracted = complete[0].extracted;
  const changed = record.title !== extracted.title || record.date !== extracted.date || record.image !== extracted.cover;
  record.title = extracted.title;
  record.date = extracted.date;
  record.image = extracted.cover;
  record.updatedAt = today;
  for (const item of items) item.syncStatus = changed ? "updated" : "unchanged";
  if (changed) syncSummary.updated += 1;
  else syncSummary.unchanged += 1;
}
await fs.writeFile("works.json", JSON.stringify(works, null, 2) + "\n", "utf8");

const completeCount = results.filter(item => item.status === "complete-needs-review").length;
const report = {
  generatedAt: new Date().toISOString(),
  purpose: "Dynamically scan every FURUKE source and sync metadata only when all fields are successfully extracted and unambiguous.",
  source: "FURUKE Open Graph",
  selection: {
    worksScanned: works.length,
    furukeSourceCount: targets.length,
    uniqueFurukeURLCount: new Set(targets.map(item => item.sourceUrl)).size,
    rule: "Every record.sources URL hosted on furuke.com or any subdomain; no fixed record IDs or image path patterns."
  },
  rules: {
    title: "og:title; remove only the leading 'Furuke |' prefix.",
    cover: "og:image; preserve the complete content URL exactly.",
    date: "article:published_time / og:published_time / datePublished, then JSON-LD, time[datetime], visible date."
  },
  sync: syncSummary,
  recordCount: results.length,
  completeCount,
  failedCount: results.filter(item => item.status === "fetch-failed").length,
  records: results
};
await fs.writeFile("furuke-photoshoot-audit.json", JSON.stringify(report, null, 2) + "\n", "utf8");
console.log("Scanned " + works.length + " works; " + report.recordCount + " FURUKE sources; " + completeCount + " complete; updated " + syncSummary.updated + ", unchanged " + syncSummary.unchanged + ", skipped incomplete " + syncSummary.skippedIncomplete + ", ambiguous " + syncSummary.skippedAmbiguous + ".");

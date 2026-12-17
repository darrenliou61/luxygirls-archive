#!/usr/bin/env node
import fs from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(process.cwd() + "/package.json");

const works = JSON.parse(await fs.readFile("works.json", "utf8"));
if (!Array.isArray(works)) throw new Error("works.json must be an array");

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";
const IMAGE_RE = new RegExp("https?:\\/\\/megapx-assets\\.dcard\\.tw\\/images\\/" + UUID + "\\/(?:1280|640)\\.(?:webp|jpe?g)", "ig");
const IMAGE_PATH_RE = new RegExp("^/images/" + UUID + "/(1280|640)\\.(webp|jpe?g)$", "i");
const headers = {
  "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
  "accept": "text/html,application/xhtml+xml,image/avif,image/webp,image/apng,*/*",
  "accept-language": "zh-TW,zh;q=0.9,en;q=0.8"
};

function isDcardURL(value) {
  try {
    const u = new URL(String(value || ""));
    const h = u.hostname.toLowerCase().replace(/^www\./, "");
    return ["dcard.tw", "dcard.cc"].some(root => h === root || h.endsWith("." + root));
  } catch { return false; }
}
function decode(value = "") {
  return value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/\\u0026/gi, "&").replace(/\\\//g, "/");
}
function attr(tag, name) {
  const m = tag.match(new RegExp("\\b" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"));
  return decode(m ? (m[1] ?? m[2] ?? m[3] ?? "") : "");
}
function normalizeImage(value, base) {
  try {
    const u = new URL(decode(value).replace(/^['"]|['"]$/g, ""), base);
    if (u.protocol !== "https:" || u.hostname.toLowerCase() !== "megapx-assets.dcard.tw" || !IMAGE_PATH_RE.test(u.pathname)) return "";
    return u.href;
  } catch { return ""; }
}
function extractCandidates(html, pageURL) {
  const found = new Map();
  const add = (value, source, rank) => {
    const text = String(value || "").replace(/\\\//g, "/");
    for (const raw of text.match(IMAGE_RE) || []) {
      const url = normalizeImage(raw, pageURL);
      if (url && (!found.has(url) || rank < found.get(url).rank)) found.set(url, { url, source, rank });
    }
    const direct = normalizeImage(text, pageURL);
    if (direct && (!found.has(direct) || rank < found.get(direct).rank)) found.set(direct, { url: direct, source, rank });
  };

  // 1) Responsive preload links, including imageSrcSet/srcset.
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if (attr(tag, "rel").toLowerCase().split(/\s+/).includes("preload") && attr(tag, "as").toLowerCase() === "image") {
      add(attr(tag, "imageSrcSet") || attr(tag, "srcset") || attr(tag, "href"), "preload-imageSrcSet", 1);
    }
  }
  // 2) Open Graph and Twitter image metadata.
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const key = (attr(tag, "property") || attr(tag, "name") || "").toLowerCase();
    if (["og:image", "og:image:url", "twitter:image", "twitter:image:src"].includes(key)) add(attr(tag, "content"), key, 2);
  }
  // 3) Image source attributes and responsive sets.
  for (const tag of html.match(/<(?:img|source)\b[^>]*>/gi) || []) {
    add(attr(tag, "srcset") || attr(tag, "src"), "image-src-or-srcset", 3);
    add(attr(tag, "data-src") || attr(tag, "data-original"), "image-data-src", 4);
  }
  // 4) Any matching Dcard CDN URL embedded in page HTML / serialized data.
  add(html, "html-embedded-image-url", 5);

  return [...found.values()].sort((a, b) => a.rank - b.rank || score(b.url) - score(a.url));
}
function score(value) {
  const u = new URL(value);
  const m = u.pathname.match(/\/(1280|640)\.(webp|jpe?g)$/i);
  return (m?.[1] === "1280" ? 100 : 0) + (m?.[2]?.toLowerCase() === "webp" ? 10 : 0);
}
async function imageIsUsable(url) {
  try {
    const response = await fetch(url, { method: "HEAD", headers, redirect: "follow", signal: AbortSignal.timeout(15000) });
    if (response.ok && /^image\//i.test(response.headers.get("content-type") || "")) return { ok: true, status: response.status, method: "HEAD" };
  } catch {}
  try {
    const response = await fetch(url, { method: "GET", headers: { ...headers, range: "bytes=0-0" }, redirect: "follow", signal: AbortSignal.timeout(15000) });
    const type = response.headers.get("content-type") || "";
    const ok = response.ok && /^image\//i.test(type);
    if (response.body) await response.body.cancel().catch(() => {});
    return { ok, status: response.status, method: "GET", contentType: type };
  } catch (error) {
    return { ok: false, error: error?.message || String(error) };
  }
}

// Article reader is intentionally isolated from image parsing/validation.
let chromium = null;
let browser = null;
let browserInitError = "";
async function getBrowser() {
  if (browser) return browser;
  if (browserInitError) throw new Error(browserInitError);
  try {
    ({ chromium } = require("playwright"));
    browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
    return browser;
  } catch (error) {
    browserInitError = "Playwright browser unavailable: " + (error?.message || String(error));
    throw new Error(browserInitError);
  }
}
async function readArticleHTML(sourceUrl) {
  // First try a normal request; use a real headless Chromium page only when blocked.
  const response = await fetch(sourceUrl, { headers, redirect: "follow", signal: AbortSignal.timeout(25000) });
  if (response.ok) return { html: await response.text(), method: "http" };
  if (![403, 429, 503].includes(response.status)) throw new Error("article HTTP " + response.status);
  const instance = await getBrowser();
  const page = await instance.newPage({ locale: "zh-TW" });
  try {
    const nav = await page.goto(sourceUrl, { waitUntil: "domcontentloaded", timeout: 45000 });
    await page.waitForLoadState("networkidle", { timeout: 12000 }).catch(() => {});
    const html = await page.content();
    const title = await page.title().catch(() => "");
    const challenge = /checking your browser|just a moment|verify you are human|請稍候|驗證您是真人/i.test(title + " " + html.slice(0, 12000));
    if (challenge) throw new Error("browser challenge page; no automated challenge solving attempted");
    if (!nav || !nav.ok()) throw new Error("browser navigation HTTP " + (nav?.status() ?? "unknown"));
    return { html, method: "playwright-chromium" };
  } finally {
    await page.close().catch(() => {});
  }
}

const targets = works.flatMap(record => (Array.isArray(record.sources) ? record.sources : [])
  .filter(isDcardURL).map(sourceUrl => ({ record, sourceUrl })));
const results = [];
for (const { record, sourceUrl } of targets) {
  const result = { recordId: record.id || "", memberIds: record.memberIds || [], sourceUrl, currentImage: record.image || "", candidates: [], extractedCover: "", status: "pending", error: "" };
  try {
    const article = await readArticleHTML(sourceUrl);
    result.articleReadMethod = article.method;
    const html = article.html;
    result.candidates = extractCandidates(html, sourceUrl);
    if (!result.candidates.length) result.status = "no-matching-image";
    else {
      for (const candidate of result.candidates) {
        const check = await imageIsUsable(candidate.url);
        candidate.validation = check;
        if (check.ok) { result.extractedCover = candidate.url; result.selectedFrom = candidate.source; result.status = "complete"; break; }
      }
      if (!result.extractedCover) result.status = "no-usable-image";
    }
  } catch (error) {
    result.status = "article-fetch-failed";
    result.error = error?.message || String(error);
  }
  results.push(result);
}

const byRecord = new Map();
for (const item of results) {
  if (!byRecord.has(item.recordId)) byRecord.set(item.recordId, []);
  byRecord.get(item.recordId).push(item);
}
const sync = { updated: 0, unchanged: 0, skippedIncomplete: 0, skippedAmbiguous: 0, skippedMissingRecord: 0 };
const today = new Date().toISOString().slice(0, 10);
for (const [id, items] of byRecord) {
  if (items.some(item => item.status !== "complete")) { sync.skippedIncomplete++; continue; }
  const covers = new Set(items.map(item => item.extractedCover));
  if (covers.size !== 1) { sync.skippedAmbiguous++; items.forEach(item => item.syncStatus = "skipped-ambiguous"); continue; }
  const record = works.find(item => item.id === id);
  if (!record) { sync.skippedMissingRecord++; continue; }
  const cover = items[0].extractedCover;
  const changed = record.image !== cover;
  record.image = cover;
  record.imageSelection = "Dcard HTML 多來源圖片辨識＋CDN 可用性驗證";
  if (changed) record.updatedAt = today;
  items.forEach(item => item.syncStatus = changed ? "updated" : "unchanged");
  if (changed) sync.updated++; else sync.unchanged++;
}
if (browser) await browser.close().catch(() => {});
await fs.writeFile("works.json", JSON.stringify(works, null, 2) + "\n", "utf8");
const report = {
  generatedAt: new Date().toISOString(),
  purpose: "Extract Dcard CDN images from article HTML using multiple sources, validate image availability, and sync only unambiguous usable covers.",
  rule: "Prefer preload imageSrcSet, then Open Graph/Twitter metadata, image src/srcset/data attributes, then any embedded matching Dcard CDN URL. Prefer 1280.webp; validate the image URL before syncing.",
  articleAccess: "Try standard HTTP first; on 403/429/503, use headless Chromium to render the public article. Do not solve or bypass interactive challenges.",
  browserInitError,
  selection: { worksScanned: works.length, dcardSourceCount: targets.length, uniqueDcardURLCount: new Set(targets.map(item => item.sourceUrl)).size },
  sync,
  recordCount: results.length,
  completeCount: results.filter(item => item.status === "complete").length,
  articleFetchFailedCount: results.filter(item => item.status === "article-fetch-failed").length,
  records: results
};
await fs.writeFile("dcard-cover-audit.json", JSON.stringify(report, null, 2) + "\n", "utf8");
console.log("Scanned " + works.length + " works; " + results.length + " Dcard sources; " + report.completeCount + " usable covers; updated " + sync.updated + ".");

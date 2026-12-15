#!/usr/bin/env node
/**
 * Build a review-only index of YouTube metadata for records already present
 * in works.json, media.json and podcasts.json.
 *
 * IMPORTANT: This script never edits memberIds, credits, dates or source data.
 * Descriptions are retained for manual verification; they are not parsed into
 * member credits automatically.
 */
import fs from "node:fs/promises";

const apiKey = process.env.YOUTUBE_API_KEY;
if (!apiKey) {
  throw new Error("Missing YOUTUBE_API_KEY environment variable.");
}

const dataFiles = ["works.json", "media.json", "podcasts.json"];
const records = [];
const idPattern = /^[A-Za-z0-9_-]{11}$/;

function videoIdFromUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    const host = url.hostname.replace(/^www\./, "").toLowerCase();
    let id = null;
    if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0];
    else if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      if (url.pathname === "/watch") id = url.searchParams.get("v");
      else {
        const parts = url.pathname.split("/").filter(Boolean);
        if (["embed", "shorts", "live", "v"].includes(parts[0])) id = parts[1];
      }
    }
    return idPattern.test(id || "") ? id : null;
  } catch {
    return null;
  }
}

for (const file of dataFiles) {
  let data;
  try {
    data = JSON.parse(await fs.readFile(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") continue;
    throw new Error(`Cannot read ${file}: ${error.message}`);
  }
  if (!Array.isArray(data)) throw new Error(`${file} must contain a JSON array.`);

  for (const record of data) {
    const candidates = [
      record.videoUrl,
      record.url,
      record.youtubeUrl,
      ...(Array.isArray(record.sources) ? record.sources : [])
    ];
    const urls = [...new Set(candidates.filter(Boolean))];
    const ids = [...new Set(urls.map(videoIdFromUrl).filter(Boolean))];
    for (const videoId of ids) {
      records.push({
        sourceFile: file,
        recordId: record.id || "",
        recordTitle: record.title || record.name || "",
        recordType: record.type || record.category || "",
        memberIds: Array.isArray(record.memberIds) ? record.memberIds : [],
        hostIds: Array.isArray(record.hostIds) ? record.hostIds : [],
        videoId,
        videoUrl: `https://www.youtube.com/watch?v=${videoId}`
      });
    }
  }
}

const uniqueIds = [...new Set(records.map(item => item.videoId))];
const metadata = new Map();

for (let offset = 0; offset < uniqueIds.length; offset += 50) {
  const batch = uniqueIds.slice(offset, offset + 50);
  const endpoint = new URL("https://www.googleapis.com/youtube/v3/videos");
  endpoint.searchParams.set("part", "snippet,contentDetails");
  endpoint.searchParams.set("id", batch.join(","));
  endpoint.searchParams.set("key", apiKey);

  const response = await fetch(endpoint);
  const payload = await response.json();
  if (!response.ok) {
    const reason = payload?.error?.errors?.[0]?.reason || payload?.error?.status || response.status;
    const message = payload?.error?.message || response.statusText;
    throw new Error(`YouTube Data API request failed (${reason}): ${message}`);
  }

  for (const video of payload.items || []) {
    metadata.set(video.id, {
      title: video.snippet?.title || "",
      description: video.snippet?.description || "",
      channelTitle: video.snippet?.channelTitle || "",
      channelId: video.snippet?.channelId || "",
      publishedAt: video.snippet?.publishedAt || "",
      tags: video.snippet?.tags || [],
      categoryId: video.snippet?.categoryId || "",
      duration: video.contentDetails?.duration || "",
      defaultLanguage: video.snippet?.defaultLanguage || "",
      liveBroadcastContent: video.snippet?.liveBroadcastContent || "none"
    });
  }
}

const output = {
  generatedAt: new Date().toISOString(),
  purpose: "YouTube metadata review only. Existing member credits and source records are not changed automatically.",
  sourceFiles: dataFiles,
  linkedRecordCount: records.length,
  uniqueVideoCount: uniqueIds.length,
  missingVideoCount: uniqueIds.filter(id => !metadata.has(id)).length,
  records: records
    .map(record => ({ ...record, youtube: metadata.get(record.videoId) || null }))
    .sort((a, b) => a.sourceFile.localeCompare(b.sourceFile) ||
      a.recordId.localeCompare(b.recordId) || a.videoId.localeCompare(b.videoId))
};

await fs.writeFile("youtube-video-audit.json", JSON.stringify(output, null, 2) + "\n", "utf8");
console.log(`Wrote youtube-video-audit.json: ${records.length} linked records, ${uniqueIds.length} unique videos, ${output.missingVideoCount} unavailable/private/deleted videos.`);

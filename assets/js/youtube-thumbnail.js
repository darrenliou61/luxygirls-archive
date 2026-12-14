/* Shared YouTube thumbnail resolver for LuxyGirls Archive.
   Accepts YouTube watch, youtu.be, shorts, live, embed and playlist URLs.
   Playlist URLs do not contain a single video thumbnail; a video URL is required. */
(function (global) {
  'use strict';
  function videoId(value) {
    if (!value) return '';
    if (Array.isArray(value)) {
      for (const item of value) { const found = videoId(item); if (found) return found; }
      return '';
    }
    const raw = String(value).trim();
    if (!raw) return '';
    try {
      const url = new URL(raw, global.location && global.location.href);
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      if (host === 'youtu.be') return (url.pathname.split('/').filter(Boolean)[0] || '').match(/^[A-Za-z0-9_-]{11}$/)?.[0] || '';
      if (/(^|\.)youtube\.com$/.test(host) || host === 'youtube-nocookie.com' || host.endsWith('.youtube-nocookie.com')) {
        const fromQuery = url.searchParams.get('v');
        if (fromQuery && /^[A-Za-z0-9_-]{11}$/.test(fromQuery)) return fromQuery;
        const parts = url.pathname.split('/').filter(Boolean);
        if (['embed', 'shorts', 'live', 'v'].includes(parts[0]) && /^[A-Za-z0-9_-]{11}$/.test(parts[1] || '')) return parts[1];
      }
    } catch (_) {}
    const match = raw.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/i);
    return match ? match[1] : '';
  }
  function thumbnail() {
    for (const value of arguments) {
      const id = videoId(value);
      if (id) return 'https://img.youtube.com/vi/' + id + '/hqdefault.jpg';
    }
    return '';
  }
  global.LuxyYouTubeThumbnail = { videoId, thumbnail };
})(window);

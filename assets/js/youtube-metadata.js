/* Shared YouTube metadata resolver.
   YouTube oEmbed is the preferred title source; Piped is a fallback for dates and channel artwork.
   Stored JSON dates remain authoritative. */
(function (global) {
  'use strict';
  const endpoints = ['https://pipedapi.ducks.party', 'https://api.piped.private.coffee'];
  function videoId(value) {
    if (!value) return '';
    try {
      const url = new URL(String(value), global.location && global.location.href);
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      if (host === 'youtu.be') return (url.pathname.split('/').filter(Boolean)[0] || '').match(/^[A-Za-z0-9_-]{11}$/)?.[0] || '';
      if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtube-nocookie.com' || host.endsWith('.youtube-nocookie.com')) {
        const queryId = url.searchParams.get('v');
        if (queryId && /^[A-Za-z0-9_-]{11}$/.test(queryId)) return queryId;
        const parts = url.pathname.split('/').filter(Boolean);
        if (['embed', 'shorts', 'live', 'v'].includes(parts[0]) && /^[A-Za-z0-9_-]{11}$/.test(parts[1] || '')) return parts[1];
      }
    } catch (_) {}
    return '';
  }
  function isoDate(value) {
    if (value === null || value === undefined || value === '') return '';
    const match = String(value).trim().match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})(?:$|T|\s)/);
    if (!match) return '';
    const year = Number(match[1]), month = Number(match[2]), day = Number(match[3]);
    const check = new Date(Date.UTC(year, month - 1, day));
    if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) return '';
    return match[1] + '-' + match[2] + '-' + match[3];
  }
  function timestampDate(value) {
    const number = Number(value);
    if (!Number.isFinite(number) || number <= 0) return '';
    const date = new Date(number < 100000000000 ? number * 1000 : number);
    if (Number.isNaN(date.getTime())) return '';
    return date.getUTCFullYear() + '-' + String(date.getUTCMonth() + 1).padStart(2, '0') + '-' + String(date.getUTCDate()).padStart(2, '0');
  }
  function formatDate(value) {
    const exact = isoDate(value);
    if (exact) return exact.replace(/-/g, '.');
    const yearOnly = String(value || '').trim().match(/^\d{4}$/);
    return yearOnly ? yearOnly[0] : '日期待確認';
  }
  async function fetchVideo(url) {
    const id = videoId(url);
    if (!id) return { title: '', date: '', author: '', thumbnail: '', channelImage: '' };
    let title = '', author = '', date = '', thumbnail = '', channelImage = '';
    try {
      const response = await fetch('https://www.youtube.com/oembed?url=' + encodeURIComponent(url) + '&format=json');
      if (response.ok) {
        const data = await response.json();
        title = data.title || '';
        author = data.author_name || '';
      }
    } catch (_) {}
    for (const base of endpoints) {
      try {
        const response = await fetch(base + '/streams/' + encodeURIComponent(id), { headers: { Accept: 'application/json' } });
        if (!response.ok) continue;
        const data = await response.json();
        if (!title && data.title) title = data.title;
        if (!author && data.uploader) author = data.uploader;
        date = date || isoDate(data.uploadDate) || isoDate(data.uploadedDate) || isoDate(data.publishedAt) || timestampDate(data.uploaded);
        thumbnail = thumbnail || data.thumbnailUrl || data.thumbnail || '';
        channelImage = channelImage || data.uploaderAvatar || data.uploaderAvatarUrl || '';
        if (title && date && channelImage) break;
      } catch (_) {}
    }
    return { title, date, author, thumbnail, channelImage };
  }
  global.LuxyYouTubeMetadata = Object.freeze({ videoId, isoDate, formatDate, fetch: fetchVideo });
})(window);

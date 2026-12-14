/* Fetch the publisher's article image metadata for news cards without a stored cover.
   Microlink extracts normalized article metadata (including the primary image).
   Successful lookups are cached in localStorage to avoid repeated requests. */
(function (global) {
  'use strict';
  const CACHE_PREFIX = 'lga:article-thumbnail:v1:';
  const validImage = value => {
    try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; }
    catch (_) { return ''; }
  };
  function readCache(url) {
    try { return global.localStorage.getItem(CACHE_PREFIX + url) || ''; }
    catch (_) { return ''; }
  }
  function writeCache(url, image) {
    try { global.localStorage.setItem(CACHE_PREFIX + url, image); }
    catch (_) {}
  }
  async function extract(url) {
    const cached = readCache(url);
    if (cached) return cached === 'none' ? '' : cached;
    const endpoint = 'https://api.microlink.io/?url=' + encodeURIComponent(url);
    try {
      const response = await fetch(endpoint, { method: 'GET' });
      if (!response.ok) throw new Error('Metadata service HTTP ' + response.status);
      const payload = await response.json();
      const image = payload && payload.status === 'success'
        ? validImage(payload.data && payload.data.image && payload.data.image.url)
        : '';
      writeCache(url, image || 'none');
      return image;
    } catch (_) {
      return '';
    }
  }
  async function load(root) {
    if (!root) return;
    const cards = Array.from(root.querySelectorAll('article[data-article-url]'));
    await Promise.all(cards.map(async card => {
      const url = card.getAttribute('data-article-url');
      if (!url || card.querySelector('.gallery-image')) return;
      const imageURL = await extract(url);
      if (!imageURL || !card.isConnected) return;
      const title = card.querySelector('.gallery-overlay h2')?.textContent || '新聞封面';
      const image = document.createElement('img');
      image.className = 'gallery-image';
      image.alt = title;
      image.loading = 'lazy';
      image.src = imageURL;
      image.onerror = () => image.remove();
      const fallback = card.querySelector('.gallery-fallback');
      if (fallback) fallback.replaceWith(image);
      else card.prepend(image);
    }));
  }
  global.LuxyArticleThumbnail = { load, extract };
})(window);

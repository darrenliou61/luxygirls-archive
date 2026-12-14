/* Shared JSON loader for LuxyGirls Archive.
   Required files reject on HTTP, parse, or schema errors.
   Optional files return their declared fallback instead. */
(function (global) {
  'use strict';

  async function load(path, options) {
    const settings = Object.assign({
      optional: false,
      fallback: [],
      expected: 'array',
      cache: 'no-store'
    }, options || {});

    try {
      const response = await fetch(path, { cache: settings.cache });
      if (!response.ok) {
        throw new Error(path + ' returned HTTP ' + response.status);
      }

      const data = await response.json();
      if (settings.expected === 'array' && !Array.isArray(data)) {
        throw new Error(path + ' must contain a JSON array');
      }
      if (settings.expected === 'object' && (!data || Array.isArray(data) || typeof data !== 'object')) {
        throw new Error(path + ' must contain a JSON object');
      }
      return data;
    } catch (error) {
      if (settings.optional) return settings.fallback;
      throw error;
    }
  }

  function loadMany(files) {
    return Promise.all(files.map(function (file) {
      return typeof file === 'string' ? load(file) : load(file.path, file.options);
    }));
  }

  function showError(target, message) {
    const element = typeof target === 'string' ? document.getElementById(target) : target;
    if (!element) return;
    element.textContent = message || '資料載入失敗，請稍後再試。';
  }

  global.LuxyData = Object.freeze({ load, loadMany, showError });
})(window);

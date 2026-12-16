/* Shared JSON loader for LuxyGirls Archive.
   Required files reject on HTTP, parse, or schema errors.
   Optional files return their declared fallback instead. */
(function (global) {
  'use strict';

  async function load(path, options) {
    if (typeof path !== 'string' || !path.trim()) {
      throw new TypeError('A non-empty JSON file path is required.');
    }

    const settings = Object.assign({
      optional: false,
      fallback: [],
      expected: 'array',
      cache: 'no-store'
    }, options || {});

    if (!['array', 'object', 'any'].includes(settings.expected)) {
      throw new TypeError(path + ' has an unsupported expected data type.');
    }
    if (settings.optional && settings.expected === 'array' && !Array.isArray(settings.fallback)) {
      throw new TypeError(path + ' optional fallback must be an array.');
    }
    if (settings.optional && settings.expected === 'object' &&
        (!settings.fallback || Array.isArray(settings.fallback) || typeof settings.fallback !== 'object')) {
      throw new TypeError(path + ' optional fallback must be an object.');
    }

    try {
      const response = await fetch(path, { cache: settings.cache });
      if (!response.ok) {
        throw new Error(path + ' returned HTTP ' + response.status);
      }

      let data;
      try {
        data = await response.json();
      } catch (error) {
        throw new Error(path + ' contains invalid JSON: ' + error.message);
      }

      if (settings.expected === 'array' && !Array.isArray(data)) {
        throw new Error(path + ' must contain a JSON array.');
      }
      if (settings.expected === 'object' && (!data || Array.isArray(data) || typeof data !== 'object')) {
        throw new Error(path + ' must contain a JSON object.');
      }
      return data;
    } catch (error) {
      if (settings.optional) return settings.fallback;
      throw error;
    }
  }

  function loadMany(files) {
    if (!Array.isArray(files)) {
      return Promise.reject(new TypeError('loadMany expects an array of file definitions.'));
    }
    return Promise.all(files.map(function (file) {
      if (typeof file === 'string') return load(file);
      if (!file || typeof file !== 'object' || typeof file.path !== 'string') {
        throw new TypeError('Each loadMany entry must be a path or a { path, options } object.');
      }
      return load(file.path, file.options);
    }));
  }

  function showError(target, message) {
    const element = typeof target === 'string' ? document.getElementById(target) : target;
    if (!element) return;
    element.textContent = message || '資料載入失敗，請稍後再試。';
  }

  global.LuxyData = Object.freeze({ load, loadMany, showError });
})(window);

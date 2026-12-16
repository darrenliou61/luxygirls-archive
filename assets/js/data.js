/* Shared JSON loader for LuxyGirls Archive.
   Required files reject on HTTP, parse, or schema errors.
   Optional files return their declared fallback instead. */
(function (global) {
  'use strict';

  function makeError(message, code, cause) {
    const error = new Error(message);
    error.code = code;
    if (cause) error.cause = cause;
    return error;
  }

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
        throw makeError(path + ' returned HTTP ' + response.status, 'HTTP_ERROR');
      }

      let data;
      try {
        data = await response.json();
      } catch (error) {
        throw makeError(path + ' contains invalid JSON: ' + error.message, 'INVALID_JSON', error);
      }

      if (settings.expected === 'array' && !Array.isArray(data)) {
        throw makeError(path + ' must contain a JSON array.', 'INVALID_SCHEMA');
      }
      if (settings.expected === 'object' && (!data || Array.isArray(data) || typeof data !== 'object')) {
        throw makeError(path + ' must contain a JSON object.', 'INVALID_SCHEMA');
      }
      return data;
    } catch (error) {
      if (settings.optional) return settings.fallback;
      if (!error.code) error.code = 'FETCH_FAILED';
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

  function resolveTarget(target) {
    return typeof target === 'string' ? document.getElementById(target) : target;
  }

  function showError(target, message) {
    const element = resolveTarget(target);
    if (!element) return;
    element.dataset.lgaDataState = 'error';
    element.setAttribute('role', 'alert');
    element.textContent = message || '資料載入失敗，請稍後再試。';
  }

  function showEmpty(target, message) {
    const element = resolveTarget(target);
    if (!element) return;
    element.dataset.lgaDataState = 'empty';
    element.setAttribute('aria-live', 'polite');
    element.textContent = message || '目前沒有符合條件的資料。';
  }

  function markState(target, state) {
    const element = resolveTarget(target);
    if (!element || !['loading', 'ready', 'empty', 'error'].includes(state)) return;
    element.dataset.lgaDataState = state;
    if (state === 'error') element.setAttribute('role', 'alert');
    else element.setAttribute('aria-live', 'polite');
  }

  global.LuxyData = Object.freeze({ load, loadMany, showError, showEmpty, markState });
})(window);

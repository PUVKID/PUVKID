'use strict';

let searchEngine = null;
let searchOwner = null;
let searchLoad = null;
const searchEncoding = new TextEncoder();
const normalizedSearchText = value => value.normalize('NFC').toLowerCase();

// Download only after a browser search is used; the original path also serves first input.
function prepareSearchEngine() {
  if (!searchLoad) {
    searchLoad = fetch('search.wasm')
      .then(async response => {
        if (!response.ok) throw new Error('Search module unavailable');
        if ((response.headers.get('content-type') || '').includes('application/wasm')) {
          return WebAssembly.instantiateStreaming(response);
        }
        return WebAssembly.instantiate(await response.arrayBuffer());
      })
      .then(result => { searchEngine = result.instance.exports; })
      .catch(() => { searchEngine = null; });
  }
  return searchLoad;
}

function makeSearch(rows, label, isCurrent = () => true) {
  let texts;
  const identity = {};
  let queued = false;
  let preparing = false;
  function loadIndex() {
    texts ??= rows.map(row => normalizedSearchText(label(row)));
    const chunks = texts.map(value => searchEncoding.encode(value));
    const size = chunks.reduce((sum, bytes) => sum + bytes.length, 0);
    if (!searchEngine.setup(size, rows.length)) return false;
    const memory = searchEngine.memory.buffer;
    const corpus = new Uint8Array(memory, searchEngine.corpus_ptr(), size);
    const offsets = new Uint32Array(memory, searchEngine.offsets_ptr(), rows.length + 1);
    let count = 0;
    offsets[0] = 0;
    for (let i = 0; i < chunks.length; i++) {
      corpus.set(chunks[i], count);
      count += chunks[i].length;
      offsets[i+1] = count;
    }
    searchOwner = identity;
    return true;
  }
  function queuePreparation() {
    if (queued || preparing || typeof requestIdleCallback !== 'function') return;
    const prepare = () => {
      if (!searchEngine || queued || !isCurrent()) return;
      queued = true;
      requestIdleCallback(() => {
        queued = false;
        try { if (isCurrent()) loadIndex(); } catch { searchOwner = null; }
      }, {timeout:800});
    };
    if (searchEngine) { prepare(); return; }
    preparing = true;
    prepareSearchEngine().then(() => { preparing = false; prepare(); });
  }
  return function search(value) {
    if (!value) return rows;
    const query = normalizedSearchText(value);
    const fallback = () => {
      texts ??= rows.map(row => normalizedSearchText(label(row)));
      return rows.filter((_, index) => texts[index].includes(query));
    };
    // Preserve the JavaScript definition for unmatched UTF-16 surrogates.
    if (/[\ud800-\udfff]/u.test(query) || rows.length > 80_000) return fallback();
    if (!searchEngine) {
      queuePreparation();
      prepareSearchEngine();
      return fallback();
    }
    try {
      const needle = searchEncoding.encode(query);
      if (needle.length > 1024) return fallback();
      if (searchOwner !== identity) {
        if (typeof requestIdleCallback === 'function') {
          queuePreparation();
          return fallback();
        }
        if (!loadIndex()) return fallback();
      }
      const memory = searchEngine.memory.buffer;
      new Uint8Array(memory, searchEngine.pattern_ptr(), needle.length).set(needle);
      const size = searchEngine.find(needle.length);
      if (size < 0 || size > rows.length) return fallback();
      const matched = new Uint32Array(memory, searchEngine.matches_ptr(), size);
      const output = new Array(size);
      for (let i=0;i<size;i++) output[i]=rows[matched[i]];
      return output;
    } catch {
      searchOwner = null;
      return fallback();
    }
  };
}



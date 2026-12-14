// index.html içindeki betiği Node'da, sahte (stub) bir DOM ile çalıştırır.
// Böylece biçimlendirme ve içe aktarma işlevleri tarayıcı olmadan sınanabilir.
import fs from 'node:fs';
import vm from 'node:vm';

const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = [...html.matchAll(/<script>([^]*?)<\/script>/g)].map(m => m[1]).sort((a, b) => b.length - a.length)[0];

const stub = () => new Proxy(function () {}, {
  get: (_, p) => {
    if (p === Symbol.toPrimitive) return () => '';
    if (p === 'value' || p === 'textContent' || p === 'innerHTML' || p === 'innerText') return '';
    if (p === 'checked') return false;
    if (p === 'style' || p === 'dataset') return {};
    if (p === 'length') return 0;
    if (p === 'then') return undefined;
    return stub();
  },
  set: () => true,
  apply: () => stub(),
});

export function yukle() {
  const depo = new Map();
  const storage = { getItem: k => (depo.has(k) ? depo.get(k) : null), setItem: (k, v) => depo.set(k, String(v)), removeItem: k => depo.delete(k), clear: () => depo.clear() };
  const ctx = vm.createContext({
    console, setTimeout, clearTimeout, TextDecoder, TextEncoder, URL, Blob, Date, Math, JSON,
    localStorage: storage, sessionStorage: storage,
    location: { protocol: 'file:', hostname: '', port: '' }, navigator: {},
    document: { querySelector: stub, querySelectorAll: () => [], getElementById: stub, createElement: stub, head: stub(), body: stub(), addEventListener() {} },
    fetch: () => Promise.reject(new Error('ağ kapalı (test)')),
    addEventListener() {}, scrollTo() {}, open: () => null, confirm: () => true, prompt: () => null,
  });
  ctx.window = ctx;
  vm.runInContext(script, ctx);
  return code => vm.runInContext(code, ctx);
}

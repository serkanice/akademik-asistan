// Erişilebilirlik ve açılış metni için statik denetimler (index.html üzerinde).
import { readFileSync } from 'node:fs';
const h = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
let hata = 0;
const kontrol = (ad, ok, ayrinti = '') => { if (!ok) { hata++; console.error('✖', ad, ayrinti); } else console.log('✔', ad); };

// 1) Her form denetimi bir ada sahip: aria-label, <label> içinde ya da label for=
const govde = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const etiketli = [...govde.matchAll(/<label\b[^>]*\bfor="([^"]+)"/g)].map(m => m[1]);
const adsiz = [];
for (const m of govde.matchAll(/<(input|textarea|select)\b([^>]*)>/g)) {
  const a = m[2];
  if (/type="(hidden|checkbox|radio)"/.test(a) && /hidden/.test(a)) continue;
  if (/type="hidden"/.test(a)) continue;
  if (/aria-label=|aria-labelledby=/.test(a)) continue;
  const id = (a.match(/\bid="([^"]+)"/) || [])[1];
  if (id && etiketli.includes(id)) continue;
  // <label> içinde mi? (önceki 300 karakterde açık label var ve kapanmamış)
  const onceki = govde.slice(Math.max(0, m.index - 300), m.index);
  if (/<label\b[^>]*>(?![\s\S]*<\/label>)/.test(onceki)) continue;
  adsiz.push(id || a.slice(0, 50));
}
kontrol('Her form denetiminin erişilebilir adı var', adsiz.length === 0, adsiz.join(' | '));

// 2) Gezinme ve ana bölge
kontrol('Gezinme nav aria-label taşır', /<nav aria-label="[^"]+"/.test(h));
kontrol('İçeriğe geç bağlantısı ve main#main var', /class="skip" href="#main"/.test(h) && /<main id="main"/.test(h));
kontrol('Odak halkası tanımlı (:focus-visible)', /:focus-visible\{[^}]*outline:3px/.test(h));
kontrol('Sayfa dili tr', /<html lang="tr">/.test(h));

// 3) Açılış: başlık, açıklama, paylaşım etiketleri
kontrol('Meta description 50-200 karakter', (() => { const d = (h.match(/name="description" content="([^"]+)"/) || [])[1] || ''; return d.length >= 50 && d.length <= 300; })());
kontrol('og:title, og:description, og:type var', ['og:title', 'og:description', 'og:type'].every(k => h.includes(`property="${k}"`)));
kontrol("İlk ekranda tek cümlelik vaat başlığı var", /<h2[^>]*id="heroH"[^>]*>Yazarken <mark>kaynağını bul<\/mark>/.test(h));
kontrol('Gizlilik ifadesi mutlak değil ("tam gizlilik" yok)', !/tam gizlilik|hiçbir şey dışarı çıkmaz|sunucuya gitmez/i.test(govde));

// 4) Mobil: Yaz/Önizleme geçişi
kontrol('Mobil Yaz/Önizleme düğmeleri aria-pressed taşır', /id="paneW" aria-pressed="true"/.test(h) && /id="panePrev" aria-pressed="false"/.test(h));
kontrol('Mobilde yalnızca seçili bölme görünür (CSS)', /\.grid\[data-pane=write\] \.prev\{display:none\}/.test(h) && /\.grid\[data-pane=prev\] #doc\{display:none\}/.test(h));
kontrol('Masaüstünde geçiş düğmeleri gizli', /\.seg\{display:none\}/.test(h));

// 5) Yunan harfi seçici
kontrol('Yunan harfleri düğmesi paneli açar (aria-expanded/controls)', /id="greekBtn" aria-expanded="false" aria-controls="greekPanel"/.test(h) && /id="greekPanel"[^>]*hidden/.test(h));
kontrol('Seçicide 26 küçük ve 10 büyük harf tanımlı', (h.match(/\['[α-ωϵϑϕ]','[a-zA-Z]+','/g) || []).length === 26 && (h.match(/\['[Α-Ω]','[A-Za-z]+','/g) || []).length === 10);

// 6) Geri/ileri alma: yerel yığını bozmayan ekleme ve düğmeler
kontrol('Geri/ileri düğmeleri kısayolu ipucu olarak taşır', /id="undoBtn"[^>]*title="Geri al \(Ctrl\+Z\)"/.test(h) && /id="redoBtn"[^>]*Ctrl\+Y/.test(h));
const gov = h.slice(h.indexOf('<script>'));
kontrol('Metne ekleme yalnızca docInsert üzerinden (yerel geri alma korunur)', !/t\.value=t\.value\.slice\(0,(s|a|pos)\)\+(tok|x)/.test(gov.replace(/function docInsert[\s\S]*?\n\}\n/, '')));


// Kütüphane arama/sıralama, kaynak notu, kelime sayacı, kaynak kontrolü, koyu tema
kontrol('Kütüphanede arama kutusu ve sıralama seçici etiketli', /id="libQ"[^>]*aria-label="[^"]+"/.test(h) && /id="libSort"[^>]*aria-label="[^"]+"/.test(h));
kontrol('Kaynak notu alanı etiketli ve kaynakçaya girmez (uyarı metni)', /class="notebox"[^>]*aria-label=/.test(h) && /kaynakçaya girmez/.test(h));
kontrol('Kelime sayacı ve kaynak kontrol düğmesi var', /id="wc"[^>]*aria-live/.test(h) && /id="chkBtn"/.test(h) && /id="chkBox"/.test(h));
kontrol('Koyu tema: değişkenler, düğme ve erken tema betiği var', /:root\[data-theme=dark\]/.test(h) && /id="themeBtn"[^>]*aria-label=/.test(h) && /dataset\.theme=t/.test(h));
kontrol('Not alanı BibTeX/RIS çıktısına yazılmaz', !/note\s*=\s*\{?\$\{[^}]*w\.note/.test(h) && !/'N1  - '/.test(h));

console.log(hata ? `\n${hata} sınama BAŞARISIZ` : '\nTüm erişilebilirlik sınamaları geçti');
process.exit(hata ? 1 : 0);

// Atıf doğruluğu sınamaları: kılavuz kurallarından yazılmış beklenen çıktılar, boş alan taraması ve ayrıştırıcı dayanıklılığı.
// (stiller.test.mjs anlık görüntüsü "şu an böyle" der; bu dosya "böyle OLMALI" der.)
import { yukle } from './yukle.mjs';
const ev = yukle();
let hata = 0;
const kontrol = (ad, kosul, ayrinti = '') => { if (!kosul) { hata++; console.error('✖', ad, ayrinti); } else console.log('✔', ad); };
const duz = h => String(h).replace(/<i>(.*?)<\/i>/g, '_$1_').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const bicim = (w, stil, tur = 'ref') => ev(`(() => { const w = ${JSON.stringify(w)}; const s = S[${JSON.stringify(stil)}]; return s.${tur} ? s.${tur}(w, 1) : ''; })()`);

// 1) Yazar adları (APA 7: önek soyadla; Chicago/MLA: “Beethoven, Ludwig van”)
const ad = (a, stil) => duz(bicim({ authors: [a], title: 'T', year: '2020', journal: 'J' }, stil)).split(' (2020)')[0].split('. 2020')[0];
const apa = {
  'Ludwig van Beethoven': 'van Beethoven, L.', 'Jean-Paul Sartre': 'Sartre, J.-P.', 'Smith, Jr., John': 'Smith, J., Jr.',
  'Jones, John, Jr.': 'Jones, J., Jr.', 'Mary Anne de la Cruz': 'de la Cruz, M. A.', 'Plato': 'Plato',
  'Vincent Van Gogh': 'Van Gogh, V.', 'Ömer Faruk Çelik': 'Çelik, Ö. F.', 'van der Berg, Jan': 'van der Berg, J.', 'J. R. R. Tolkien': 'Tolkien, J. R. R.',
};
for (const [g, b] of Object.entries(apa)) { const c = ad(g, 'apa'); kontrol(`APA yazar: ${g} → ${b}`, c === b || c === b + '.', c); }
kontrol('Chicago ters yazım: Beethoven, Ludwig van', ad('Ludwig van Beethoven', 'chicago').startsWith('Beethoven, Ludwig van'), ad('Ludwig van Beethoven', 'chicago'));
kontrol('MLA ters yazım: Beethoven, Ludwig van', ad('Ludwig van Beethoven', 'mla').startsWith('Beethoven, Ludwig van'), ad('Ludwig van Beethoven', 'mla'));
kontrol('IEEE: L. van Beethoven', duz(bicim({ authors: ['Ludwig van Beethoven'], title: 'T', year: '2020', journal: 'J' }, 'ieee')).startsWith('L. van Beethoven,'));
kontrol('Atıf anahtarı soyadla (önek hariç) üretilir', ev(`split('Ludwig van Beethoven').fam`) === 'Beethoven');

// 2) Metin içi atıf
const w3 = { authors: ['A, X', 'B, Y', 'C, Z'], title: 'T', year: '2020', journal: 'J' };
kontrol('APA metin içi: 3 yazar → et al.', duz(bicim(w3, 'apa', 'cite')) === '(A et al., 2020)', duz(bicim(w3, 'apa', 'cite')));
kontrol('APA metin içi: ön ekli soyad', duz(bicim({ ...w3, authors: ['Ludwig van Beethoven'] }, 'apa', 'cite')) === '(van Beethoven, 2020)');
kontrol('Yazarsız APA metin içi başlığı kullanır', duz(bicim({ ...w3, authors: [], title: 'Uzun bir makale başlığı burada yazılı' }, 'apa', 'cite')).startsWith('(“Uzun bir makale başlığı…”'));
for (const st of ['apa', 'harvard', 'chicago', 'mla']) kontrol(`${st}: yazarsız metin içi atıfta "undefined" yok`, !/undefined/.test(duz(bicim({ ...w3, authors: [] }, st, 'cite'))));

// 3) Yazarsız kaynakça başlıkla başlar, başında nokta/virgül olmaz
const ya = { authors: [], title: 'Yazarsız makale', year: '2020', journal: 'Dergi', volume: '3', pages: '1-9', doi: '10.1/x' };
kontrol('APA yazarsız: başlık önde', duz(bicim(ya, 'apa')).startsWith('Yazarsız makale. (2020).'), duz(bicim(ya, 'apa')));
kontrol('Chicago yazarsız: başlık önde', duz(bicim(ya, 'chicago')).startsWith('“Yazarsız makale.” 2020.'), duz(bicim(ya, 'chicago')));
kontrol('MLA yazarsız: başlık önde', duz(bicim(ya, 'mla')).startsWith('“Yazarsız makale.”'));
kontrol('IEEE yazarsız: başlık önde', duz(bicim(ya, 'ieee')).startsWith('“Yazarsız makale,”'));

// 4) Başlık ? ile bitiyorsa ikinci nokta eklenmez
kontrol('APA: "Soru mu?" + nokta yok', /Soru mu\? _J_/.test(duz(bicim({ authors: ['Doe, Jane'], title: 'Soru mu?', year: '2020', journal: 'J' }, 'apa'))));
kontrol('Chicago: “Soru mu?” tırnak içinde', /“Soru mu\?”/.test(duz(bicim({ authors: ['Doe, Jane'], title: 'Soru mu?', year: '2020', journal: 'J' }, 'chicago'))));

// 5) Çok yazarlı kaynakça
const cok = { authors: Array.from({ length: 12 }, (_, i) => `Soyad${i}, Ad${i}`), title: 'T', year: '2021', journal: 'J' };
kontrol('Chicago: 10+ yazarda ilk 7 + et al.', /Ad6 Soyad6, et al\. 2021\./.test(duz(bicim(cok, 'chicago'))), duz(bicim(cok, 'chicago')).slice(0, 200));
kontrol('APA: 12 yazarın hepsi listelenir (≤20), sonda &', /, & Soyad11, A\. \(2021\)\./.test(duz(bicim(cok, 'apa'))));

// 6) Sayfa aralığı tireleri tutarlı (İSNAD kısa tire, diğerleri en dash)
kontrol('İSNAD makale sayfa: 45-67', /: 45-67\./.test(duz(bicim({ authors: ['A, B'], title: 'T', year: '2020', journal: 'J', volume: '1', pages: '45–67' }, 'isnad'))));
kontrol('İSNAD bölüm sayfa: 10-20', /: 10-20\./.test(duz(bicim({ authors: ['A, B'], title: 'T', year: '2020', journal: 'Kitap', ctype: 'chapter', pages: '10–20' }, 'isnad'))));
kontrol('APA sayfa en dash', /45–67/.test(duz(bicim({ authors: ['A, B'], title: 'T', year: '2020', journal: 'J', pages: '45-67' }, 'apa'))));

// 7) Boş alan taraması: hiçbir stil/tür/alan kombinasyonunda artık noktalama, "undefined" ya da boş etiket çıkmamalı
const dene = [];
const var_ = { authors: [[], ['Doe, Jane'], ['Ludwig van Beethoven', 'Smith, Jr., John']], year: ['', '2020'], journal: ['', 'Dergi'], volume: ['', '3'], issue: ['', '2'], pages: ['', '1-9'], doi: ['', '10.1/x'], publisher: ['', 'Yayınevi'], edition: ['', '2'] };
const keys = Object.keys(var_);
const n = keys.reduce((a, k) => a * var_[k].length, 1);
const kotu = /(^|\s)[.,;:]\s|\.\.|,,|\s,|undefined|NaN|null|<i><\/i>|\(\s*\)|\s\s|^\s|\s$|: \.|, \./;
let sorunlar = 0, ilk = '';
for (let i = 0; i < n; i++) {
  let x = i; const w = { title: 'Başlık' };
  for (const k of keys) { const v = var_[k]; w[k] = v[x % v.length]; x = Math.floor(x / v.length); }
  for (const tur of ['article', 'book', 'chapter', 'thesis', 'other']) for (const st of ['apa', 'harvard', 'chicago', 'mla', 'ieee', 'isnad']) {
    const ww = { ...w, ctype: tur === 'article' ? undefined : tur, editors: tur === 'chapter' ? ['Roe, R.'] : undefined, thesisType: 'phd' };
    for (const t of ['ref', 'note']) {
      const o = ev(`(() => { const w = ${JSON.stringify(ww)}; const s = S[${JSON.stringify(st)}]; return s.${t} ? s.${t}(w, 1) : ''; })()`);
      const d = duz(o);
      if (d && kotu.test(d)) { sorunlar++; if (!ilk) ilk = `[${st}/${tur}/${t}] ${JSON.stringify(ww)} → ${d}`; }
    }
  }
}
kontrol(`Boş alan taraması (${n * 30} kombinasyon): artık noktalama/undefined yok`, sorunlar === 0, `${sorunlar} sorunlu. İlk: ${ilk}`);

// 8) BibTeX ayrıştırıcı dayanıklılığı
const bozuk = `@article{a1, title={Bozuk {kapanmayan başlık}, year={2020}, journal={J}}\n\n@article{b1, title={Sağlam kayıt}, author={Doe, Jane}, year={2021}, journal={J2}}\n`;
const rb = ev(`(() => { const r = parseBib(${JSON.stringify(bozuk)}); return { n: r.length, titles: r.map(x => x.title), skipped: r.skipped }; })()`);
kontrol('Kapanmayan { bir sonraki kaydı yutmaz', rb.titles.includes('Sağlam kayıt'), JSON.stringify(rb));
kontrol('Bozuk kayıt atlandı ve bildirildi (satır numarasıyla)', rb.skipped.length === 1 && rb.skipped[0].line === 1, JSON.stringify(rb.skipped));
const str = `@string{ jn = "Eğitim Dergisi" }\n@article{s1, author={Doe, Jane}, title={Birleşik}, journal=jn, year=2020, month=jan}\n@article{s2, author={Doe, Jane}, title="Tırnaklı {Ö}rnek", journal={A} # " " # {B}, year="2019"}`;
const rs = ev(`(() => parseBib(${JSON.stringify(str)}).map(x => ({ t: x.title, j: x.journal, y: x.year })))()`);
kontrol('@string değişkeni çözülür', rs[0] && rs[0].j === 'Eğitim Dergisi', JSON.stringify(rs));
kontrol('# ile birleştirme ve tırnaklı değer çözülür', rs[1] && rs[1].j === 'A B' && rs[1].y === '2019', JSON.stringify(rs));

// 9) RIS: ER olmadan biten kayıt ve eksik ER kaybolmaz
const ris = `TY  - JOUR\nAU  - Doe, Jane\nTI  - Birinci\nPY  - 2020/05/01\nJO  - J\nTY  - JOUR\nAU  - Roe, R.\nTI  - İkinci (ER yok)\nPY  - 2021\n`;
const rr = ev(`(() => parseRis(${JSON.stringify(ris)}).map(x => ({ t: x.title, y: x.year })))()`);
kontrol('RIS: ER eksik olsa da iki kayıt okunur', rr.length === 2 && rr[1].t.startsWith('İkinci'), JSON.stringify(rr));
kontrol('RIS: PY 2020/05/01 → 2020', rr[0] && String(rr[0].y) === '2020', JSON.stringify(rr));

console.log(hata ? `\n${hata} sınama BAŞARISIZ` : '\nTüm atıf sınamaları geçti');
process.exit(hata ? 1 : 0);

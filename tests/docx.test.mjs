// Word (.docx) dışa aktarma sınamaları: paket yapısı, kaçışlar, dipnotlar, denklemler, LaTeX → Unicode.
import { yukle } from './yukle.mjs';
import { readFileSync } from 'node:fs';
const ev = yukle();
let hata = 0;
const kontrol = (ad, ok, ayrinti = '') => { if (!ok) { hata++; console.error('✖', ad, ayrinti); } else console.log('✔', ad); };
const bib = readFileSync(new URL('./fixtures/ornek.bib', import.meta.url), 'utf8');
ev(`importText('ornek.bib', ${JSON.stringify(bib)}, () => null)`);
const k = ev('lib.map(w => w.key || w.id)');
const metin = `Giriş {{${k[0]}}} ve {{${k[1]}}}.\n\nPisagor:\n$$a^2+b^2=c^2 \\label{p}$$\nDenklem \\eqref{p}, satır içi $x_1$.\n$$\\frac{a+b}{c}\\nonumber$$\nSon {{${k[0]}}}.`;
const uret = (st, ek = {}) => ev(`docxParts(Object.assign({}, tpl, ${JSON.stringify({ pno: true, tp: false, ...ek })}), ${JSON.stringify(metin)}, ${JSON.stringify(st)})`);

for (const st of ['apa', 'isnad', 'ieee']) {
  const p = uret(st);
  const doc = p['word/document.xml'];
  kontrol(`${st}: zorunlu paket parçaları var`, ['[Content_Types].xml', '_rels/.rels', 'word/document.xml', 'word/styles.xml', 'word/_rels/document.xml.rels'].every(x => x in p));
  kontrol(`${st}: ham & ya da < kaçışsız kalmamış`, Object.values(p).every(x => !/&(?!amp;|lt;|gt;|quot;|#)/.test(x)));
  kontrol(`${st}: <w:p> açılış/kapanış dengeli`, (doc.match(/<w:p>/g) || []).length === (doc.match(/<\/w:p>/g) || []).length);
  kontrol(`${st}: sayfa numarası alt bilgisi`, 'word/footer1.xml' in p && /PAGE/.test(p['word/footer1.xml']));
  kontrol(`${st}: denklem numaraları (1) var, \\nonumber olan numarasız`, /\(1\)/.test(doc) && !/\(2\)/.test(doc));
  kontrol(`${st}: \\eqref gönderme (1) oldu`, /Denklem \(1\)/.test(doc.replace(/<[^>]+>/g, '')));
  kontrol(`${st}: Kaynakça başlığı ve girişleri var`, /Kaynakça/.test(doc));
}
const isn = uret('isnad');
kontrol('İSNAD: gerçek Word dipnotları üretilir', 'word/footnotes.xml' in isn && (isn['word/document.xml'].match(/<w:footnoteReference/g) || []).length === 3 && (isn['word/footnotes.xml'].match(/<w:footnote w:id="[1-9]/g) || []).length === 3);
kontrol('APA: dipnot parçası üretilmez', !('word/footnotes.xml' in uret('apa')));
kontrol('Sayfa numarası kapalıyken alt bilgi yok', !('word/footer1.xml' in uret('apa', { pno: false })));
kontrol('Kapak sayfası sayfa sonuyla biter', /w:type="page"/.test(uret('apa', { tp: true, ttl: 'Başlık' })['word/document.xml']));
const kenar = uret('apa', { mt: '3', mb: '3', ml: '3.5', mr: '2.5', size: '12', lh: '1.5', font: 'Arial' });
kontrol('Kenar boşlukları twips (3.5 cm = 1985)', /w:left="1985"/.test(kenar['word/document.xml']) && /w:top="1701"/.test(kenar['word/document.xml']));
kontrol('Yazı tipi ve punto (12 pt = 24 yarım punto)', /w:ascii="Arial"/.test(kenar['word/styles.xml']) && /w:sz w:val="24"/.test(kenar['word/styles.xml']));
kontrol('Satır aralığı 1.5 = 360', /w:line="360"/.test(kenar['word/document.xml']));

// Kötü niyetli ya da özel karakterli başlık paketi bozmaz
ev(`lib.push(cleanWork({id:'Xevil', key:'evil2020', title:'A < B & "C" </w:t><w:evil/>', authors:['O\\'Neil, P.'], year:'2020', journal:'J<>'}))`);
const kotu = ev(`docxParts(Object.assign({}, tpl, {pno:false,tp:false}), ${JSON.stringify('Metin {{evil2020}}.')}, 'apa')`);
kontrol('Özel karakterli başlık XML\'i bozmaz (enjeksiyon yok)', !/<w:evil/.test(kotu['word/document.xml']) && /&lt;/.test(kotu['word/document.xml']));

// LaTeX → Unicode
const tr = t => ev(`texRuns(${JSON.stringify(t)}).map(r => (r.m === 'sup' ? '^(' : r.m === 'sub' ? '_(' : '') + r.t + (r.m ? ')' : '')).join('')`);
const beklenen = { 'a^2+b^2=c^2': 'a^(2)+b^(2)=c^(2)', '\\frac{a+b}{c}': '(a+b)/c', '\\frac12': '1/2', '\\alpha_{ij}': 'α_(ij)', '\\sqrt{x^2+1}': '√(x^(2)+1)', '\\sum_{i=1}^{n} x_i \\leq \\infty': '∑_(i=1)^(n) x_(i) ≤ ∞' };
for (const [g, b] of Object.entries(beklenen)) kontrol(`LaTeX → Unicode: ${g}`, tr(g) === b, tr(g));

console.log(hata ? `\n${hata} sınama BAŞARISIZ` : '\nTüm docx sınamaları geçti');
process.exit(hata ? 1 : 0);

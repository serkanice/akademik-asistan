// Çalıştır: node tests/stiller.test.mjs        (karşılaştırır)
//           node tests/stiller.test.mjs --update (anlık görüntüyü yeniler)
// Anlık görüntü "şu an böyle çıkıyor" kaydıdır; resmî kılavuzun kendisi değildir.
// Bir stili bilerek değiştirdiysen --update ile yenile ve farkı PR'da açıkla.
import fs from 'node:fs';
import { yukle } from './yukle.mjs';

const ev = yukle();
const f = p => fs.readFileSync(new URL(p, import.meta.url), 'utf8');
let hata = 0;
const kontrol = (ad, kosul, ayrinti = '') => { if (!kosul) { hata++; console.error('✖', ad, ayrinti); } else console.log('✔', ad); };

// 1) İçe aktarma
globalThis.__bib = f('./fixtures/ornek.bib');
globalThis.__ris = f('./fixtures/ornek.ris');
globalThis.__csl = f('./fixtures/ornek.csl.json');
const bib = ev(`importText('ornek.bib', ${JSON.stringify(f('./fixtures/ornek.bib'))})`);
const ris = ev(`importText('ornek.ris', ${JSON.stringify(f('./fixtures/ornek.ris'))})`);
const csl = ev(`importText('ornek.csl.json', ${JSON.stringify(f('./fixtures/ornek.csl.json'))})`);
kontrol('BibTeX: 5 kayıt', bib.add === 5, JSON.stringify(bib));
kontrol('RIS: 2 kayıt, DOI aynı olan makale çift sayılmadı', ris.add === 1 && ris.dup === 1, JSON.stringify(ris));
kontrol('CSL JSON: 1 yeni, 1 çift (DOI büyük/küçük harf)', csl.add === 1 && csl.dup === 1, JSON.stringify(csl));
const anahtarlar = ev(`ensureKeys(); lib.map(w => w.key)`);
kontrol('Atıf anahtarları benzersiz', new Set(anahtarlar).size === anahtarlar.length, anahtarlar.join(','));
const tr = ev(`lib.find(w => w.id && /okuryazarl/.test(w.title)).authors.join('|')`);
kontrol('Türkçe karakterler ve kurumsal yazar doğru çözüldü', /Yılmaz/.test(tr) && /Ayşe/.test(tr) && /Gökçe/.test(tr) && /World Health Organization/.test(tr), tr);

// 2) Biçimlendirme anlık görüntüsü (6 stil × tüm kaynaklar)
const metin = h => String(h).replace(/<i>(.*?)<\/i>/g, '_$1_').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"');
const stiller = ev(`Object.keys(S)`);
let cikti = '';
for (const k of stiller) {
  cikti += `## ${k}\n`;
  const n = ev('lib.length');
  for (let i = 0; i < n; i++) {
    const [tur, atif, kaynak, not] = ev(`(() => { const w = lib[${i}]; const s = S[${JSON.stringify(k)}]; return [tp(w), s.cite ? s.cite(w, ${i + 1}) : '', s.ref(w), s.note ? s.note(w) : '']; })()`);
    cikti += `[${tur}] ${metin(atif)}\n  ${metin(kaynak)}\n${not ? '  not: ' + metin(not) + '\n' : ''}`;
  }
  cikti += '\n';
}
const hedef = new URL('./anlik-goruntu.txt', import.meta.url);
if (process.argv.includes('--update') || !fs.existsSync(hedef)) { fs.writeFileSync(hedef, cikti); console.log('anlık görüntü yazıldı:', cikti.split('\n').length, 'satır'); }
else {
  const eski = fs.readFileSync(hedef, 'utf8');
  if (eski === cikti) console.log('✔ Biçimlendirme anlık görüntüsü aynı (' + stiller.length + ' stil)');
  else { hata++; const a = eski.split('\n'), b = cikti.split('\n'); const i = a.findIndex((x, j) => x !== b[j]); console.error(`✖ Biçimlendirme değişti. İlk fark satır ${i + 1}:\n  eski: ${a[i]}\n  yeni: ${b[i]}\n(Bilerek yaptıysan: node tests/stiller.test.mjs --update)`); }
}

// 3) Metin içi işlemler: eski W-kimlikli ve okunur anahtarlı atıf, denklem gönderme
ev(`lib.length = 0; importText('x.json', ${JSON.stringify(f('./fixtures/ornek.csl.json'))}); ensureKeys();`);
const k1 = ev('lib[0].key'), id1 = ev('lib[0].id');
const bk = ev(`build(${JSON.stringify(`A {{${k1}}} ve {{${id1}}}. $$x \\label{e1}$$ bkz \\eqref{e1} ve \\eqref{yok}`)}).html`);
kontrol('Anahtarla ve kimlikle atıf çözülür', !/kaynak yok/.test(bk), bk.slice(0, 120));
kontrol('Tanımsız \\eqref "(?)" gösterir', /\(\?\)/.test(bk));

// 4) Güvenlik: kötü niyetli içe aktarma. Kimlik/yıl/bağlantı gibi alanlar sayfaya HTML/JS sızdıramamalı.
const kotu = JSON.stringify([{ id: `x"><img src=x onerror=alert(1)>`, key: `k'});alert(1);//`, authors: ['A B'], title: 'Başlık <b>kalın</b>', year: '2020"><b>',
  journal: 'J', url: 'javascript:alert(1)', oaUrl: 'data:text/html,<script>alert(1)</script>', doi: '10.1/x"><i>', cols: [`c"><i>`, 'ok1'] }]);
ev(`lib.length = 0`);
const imp = ev(`importText('kotu.json', ${JSON.stringify(kotu)})`);
const k = ev(`lib[0]`);
kontrol('Kötü niyetli kayıt içe aktarıldı (temizlenmiş)', imp.add === 1);
kontrol('Kimlik güvenli karakterlere indirildi', /^[\w.:+\/-]{1,80}$/.test(k.id), k.id);
kontrol('Atıf anahtarı güvensizse atıldı', !k.key || /^[\w.:+\/-]+$/.test(k.key), String(k.key));
kontrol('Yıl yalnızca rakam', /^(\d{4})?$/.test(String(k.year)), String(k.year));
kontrol('javascript:/data: bağlantıları silindi', k.url === '' && k.oaUrl === '', k.url + '|' + k.oaUrl);
kontrol('Geçersiz DOI silindi', k.doi === '', k.doi);
kontrol('Başlıktan HTML etiketi temizlendi', !/</.test(k.title), k.title);
kontrol('Koleksiyon kimliklerinde güvensiz değer kalmadı', k.cols.every(c => /^[\w.:+\/-]+$/.test(c)), JSON.stringify(k.cols));
const html = ev(`S.apa.ref(lib[0]) + S.apa.cite(lib[0],1) + S.harvard.ref(lib[0])`);
kontrol('Biçimlendirilmiş kaynakçada çıplak "<img"/"onerror" yok', !/<img|onerror|<script/i.test(html), html.slice(0, 120));
ev(`lib.length = 0`);
// Yedek geri yükleme de aynı temizlikten geçmeli
const yedek = { app: 'akademik-asistan', v: 1, doc: 'x', lib: JSON.parse(kotu), tpl: { font: "x';}</style><script>alert(1)</script>", size: '12;color:red', mt: '3' } };
ev(`restoreProject(${JSON.stringify(yedek)})`);
const yl = ev(`lib.map(w => ({ id: w.id, url: w.url }))`);
kontrol('Yedekten gelen kayıt temizlendi', yl.length === 1 && yl.every(w => /^[\w.:+\/-]+$/.test(w.id) && w.url === ''), JSON.stringify(yl));
const tp2 = ev(`({ font: tpl.font, size: tpl.size, mt: tpl.mt })`);
kontrol('Yedekten gelen şablon değerleri temizlendi', tp2.font === 'Times New Roman' && tp2.size === '12' && tp2.mt === '3', JSON.stringify(tp2));

console.log(hata ? `\n${hata} sınama BAŞARISIZ` : '\nTüm sınamalar geçti');
process.exit(hata ? 1 : 0);

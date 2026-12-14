// Geri bildirim triyaj betiği sınamaları (ağ yok: GitHub ve Anthropic çağrıları taklit edilir).
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const T = createRequire(import.meta.url)('../.github/scripts/triage.cjs');
let hata = 0;
const kontrol = (ad, ok, ayrinti = '') => { if (!ok) { hata++; console.error('✖', ad, ayrinti); } else console.log('✔', ad); };
const form = (o) => Object.entries(o).map(([k, v]) => `### ${k}\n\n${v === '' ? '_No response_' : v}`).join('\n\n');

// 1) Form bölümleri ve eksik bilgi
const tamHata = form({ 'Ne oldu, ne bekliyordun?': 'Önizleme boş kalıyor, atıf görünmüyor.', 'Nasıl tekrar edebilirim? (adım adım)': '1. Örnek projeyi yükle 2. Stili değiştir', 'İşletim sistemi': 'Linux' });
kontrol('Eksiksiz hata formu: eksik yok', T.missingInfo('bug', tamHata).length === 0);
const eksik = form({ 'Ne oldu, ne bekliyordun?': 'çalışmıyor', 'Nasıl tekrar edebilirim? (adım adım)': '' });
kontrol('Kısa/boş zorunlu alanlar eksik sayılır', T.missingInfo('bug', eksik).length === 2, JSON.stringify(T.missingInfo('bug', eksik)));
kontrol('Serbest (form dışı) konu eksik sayılmaz', T.missingInfo('bug', 'Merhaba, bir şey oldu').length === 0);
kontrol('Şablon bağlantısı yoksa eksik', T.missingInfo('tpl', form({ 'Üniversite / enstitü / dergi': 'ESOGÜ', 'Yazım kılavuzunun (herkese açık) bağlantısı': '' })).length === 1);

// 2) Şablon başlıkları ile betikteki zorunlu alan adları eşleşir (şablon değişirse test kırılır)
const sablonlar = { bug: 'hata', idea: 'ozellik', tpl: 'sablon', style: 'stil' };
for (const [kind, dosya] of Object.entries(sablonlar)) {
  const y = readFileSync(new URL(`../.github/ISSUE_TEMPLATE/${dosya}.yml`, import.meta.url), 'utf8');
  const etiketler = [...y.matchAll(/^\s+label: "?(.*?)"?\s*$/gm)].map(m => m[1]);
  const gerekli = { bug: ['Ne oldu, ne bekliyordun?', 'Nasıl tekrar edebilirim? (adım adım)'], idea: ['Hangi derdini çözüyor? (önce sorunu anlat)'], tpl: ['Üniversite / enstitü / dergi', 'Yazım kılavuzunun (herkese açık) bağlantısı'], style: ['Hangi stil? (örn. İSNAD, Vancouver, derginin adı)', 'Resmî kılavuz bağlantısı veya doğru biçime örnekler'] }[kind];
  kontrol(`${dosya}.yml: zorunlu alan başlıkları betikle uyumlu`, gerekli.every(g => etiketler.includes(g)), etiketler.join(' | '));
}

// 3) Sır tespiti ve silme (değer çıktıda görünmez)
const anahtar = 'sk-ant-api03-' + 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4';
kontrol('API anahtarı tespit edilir', T.hasSecret(`şu: ${anahtar} kullandım`));
kontrol('Sıradan metin sır sayılmaz', !T.hasSecret('sk-hello ve AIza kısa') && !T.hasSecret('Zotero 7 ile denedim') && !T.hasSecret('desk-booking-management-system-implementation-plan'));
kontrol('Metne bitişik anahtar da yakalanır (Linuxsk-ant-…)', T.hasSecret('Linux' + anahtar));
kontrol('Silinen metinde anahtar kalmaz', !T.redact(`x ${anahtar} y`).includes('sk-ant') && T.redact(`x ${anahtar} y`).includes('[kaldırıldı]'));
kontrol('Yorum sırrın kendisini yazmaz', !T.triageComment({ kind: 'bug', missing: [], secret: true, dups: [] }).includes('sk-'));

// 4) Benzer konu bulma
const a = { number: 5, title: 'İSNAD stilinde kaynakça dipnotu hatalı çıkıyor' };
const b = { number: 2, title: 'İSNAD dipnotu hatalı çıkıyor kaynakça stilinde' }, c = { number: 3, title: 'Mobilde önizleme görünmüyor' };
kontrol('Benzer başlık bulunur, ilgisiz bulunmaz', T.duplicates(a, [b, c]).map(x => x.number).join() === '2');
kontrol('Kendisi ve PR benzer sayılmaz', T.duplicates(a, [a, { ...b, pull_request: {} }]).length === 0);
kontrol('Yorumda başlık güvenli (köşeli/eğik tırnak temizlenir)', !T.triageComment({ kind: 'bug', missing: [], secret: false, dups: [{ number: 9, title: '<img src=x onerror=1> `x` [a](b)' }] }).replace(T.MARK, '').match(/[<`\[]/));

// 5) Etiket türü: hasOwn (prototip anahtarları etiket sanılmaz)
kontrol('"constructor" etiketi tür sayılmaz', T.kindOf({ title: 'x', labels: [{ name: 'constructor' }] }) === 'idea');
kontrol('hata etiketi → bug', T.kindOf({ title: 'x', labels: [{ name: 'hata' }] }) === 'bug');

// 6) Haftalık özet
const simdi = new Date('2026-12-21T06:00:00Z');
const liste = [
  { number: 1, title: 'Eski hata', labels: [{ name: 'hata' }], created_at: '2026-12-01T00:00:00Z', reactions: { '+1': 0 } },
  { number: 2, title: 'Popüler öneri', labels: [{ name: 'öneri' }], created_at: '2026-12-18T00:00:00Z', reactions: { '+1': 7 } },
  { number: 3, title: 'Özet konusu', labels: [{ name: 'haftalık-özet' }], created_at: '2026-12-10T00:00:00Z' },
  { number: 4, title: 'PR', pull_request: {}, labels: [], created_at: '2026-12-10T00:00:00Z' },
];
const ozet = T.digestBody(liste, simdi);
kontrol('Özet: açık konu sayısı özet konusu ve PR hariç', /Açık konu: \*\*2\*\*/.test(ozet), ozet);
kontrol('Özet: en çok oy alan öne çıkar', /#2 \(👍 7\)/.test(ozet) && /#1 Eski hata · 👍 0 · 20 gün/.test(ozet));

// 7) Yapay zeka çıktısı ayrıştırma: şema dışı değerler elenir
const ai = T.parseAi('Şöyle: {"özet":"<b>Önizleme</b> boş","kategori":"saldırı","öncelik":"constructor","alan":"/etc/passwd"}');
kontrol('YZ çıktısı: beyaz liste dışı kategori/öncelik/alan elenir', ai && ai.kategori === null && ai.oncelik === null && ai.alan === 'diğer' && !/[<>]/.test(ai.ozet), JSON.stringify(ai));
kontrol('YZ çıktısı: bozuk JSON → null', T.parseAi('merhaba') === null && T.parseAi('{bozuk') === null);

// 8) İş akışı (taklit GitHub): yeni eksik hata konusu → etiket + yorum; sır silinir; anahtar yoksa YZ atlanır
const yap = (issue, action = 'opened', varolan = []) => {
  const log = { labels: [], comments: [], updates: [], removed: [] };
  const github = { rest: { issues: {
    update: async (x) => log.updates.push(x), listForRepo: async () => ({ data: [] }),
    addLabels: async (x) => log.labels.push(...x.labels), removeLabel: async (x) => log.removed.push(x.name),
    listComments: async () => ({ data: varolan }), createComment: async (x) => log.comments.push(x.body), updateComment: async (x) => log.comments.push(x.body) } } };
  const core = { info() {}, notice(m) { log.notice = m; }, warning(m) { log.warn = m; } };
  return { log, github, core, context: { repo: { owner: 'o', repo: 'r' }, payload: { action, issue: { number: 7, labels: [{ name: 'hata' }], ...issue } } } };
};
{ const e = yap({ title: 'Hata', body: eksik }); await T.runTriage(e);
  kontrol('Eksik hata: bilgi-bekleniyor etiketi ve yorum', e.log.labels.includes('bilgi-bekleniyor') && e.log.comments.length === 1 && e.log.comments[0].includes('eksik')); }
{ const e = yap({ title: 'Hata', body: tamHata + `\n\nanahtarım ${anahtar}` }); await T.runTriage(e);
  kontrol('Sır içeren konu: gövde silinir, yorum uyarır', e.log.updates.length === 1 && !e.log.updates[0].body.includes('sk-ant') && e.log.comments[0].includes('iptal')); }
{ const e = yap({ title: 'Hata', body: tamHata }); await T.runTriage(e);
  kontrol('Eksiksiz hata: etiket eklenmez, teşekkür yorumu', !e.log.labels.includes('bilgi-bekleniyor') && /Hata kaydı alındı/.test(e.log.comments[0])); }
{ const e = yap({ title: 'Hata', body: tamHata, labels: [{ name: 'hata' }, { name: 'bilgi-bekleniyor' }] }, 'edited',
    [{ body: T.MARK + '\neski', user: { type: 'Bot' }, id: 1 }]); await T.runTriage(e);
  kontrol('Bilgi tamamlanınca etiket kalkar, aynı yorum güncellenir', e.log.removed.includes('bilgi-bekleniyor') && e.log.comments.length === 1); }
{ const e = yap({ title: 'Hata', body: tamHata }); let cagri = 0;
  await T.runAi({ ...e, key: '', fetchImpl: async () => { cagri++; } });
  kontrol('API anahtarı yoksa YZ çağrılmaz', cagri === 0 && /tanımlı değil/.test(e.log.notice)); }
{ const e = yap({ title: 'Hata', body: tamHata + anahtar }); let cagri = 0;
  await T.runAi({ ...e, key: 'x', fetchImpl: async () => { cagri++; } });
  kontrol('Sır içeren konu yapay zekaya gönderilmez', cagri === 0); }
{ const e = yap({ title: 'Hata', body: tamHata }); let gonderilen;
  await T.runAi({ ...e, key: 'test-anahtar', fetchImpl: async (u, o) => { gonderilen = { u, o }; return { ok: true, json: async () => ({ content: [{ text: '{"özet":"Önizleme boş kalıyor","kategori":"hata","öncelik":"yüksek","alan":"yazı"}' }] }) }; } });
  const g = JSON.parse(gonderilen.o.body);
  kontrol('YZ isteği: doğru adres, anahtar başlıkta, issue <issue> içinde veri', gonderilen.u === 'https://api.anthropic.com/v1/messages' && gonderilen.o.headers['x-api-key'] === 'test-anahtar' && /<issue>/.test(g.messages[0].content) && /GÜVENİLMEZ/.test(g.system));
  kontrol('YZ sonucu: yalnızca beyaz listedeki etiketler eklenir', e.log.labels.join() === 'yapay-zeka-özeti,öncelik-yüksek' && /Otomatik ön değerlendirme/.test(e.log.comments[0])); }

// 9) İş akışı dosyaları: sabitlenmiş eylemler, kabuğa issue metni verilmez
for (const f of ['triaj', 'bayat', 'haftalik-ozet', 'test', 'onay']) {
  const y = readFileSync(new URL(`../.github/workflows/${f}.yml`, import.meta.url), 'utf8');
  const kullan = [...y.matchAll(/uses:\s*(\S+)/g)].map(m => m[1]);
  kontrol(`${f}.yml: tüm eylemler tam SHA'ya sabit`, kullan.every(u => /@[0-9a-f]{40}$/.test(u)), kullan.join(' '));
  kontrol(`${f}.yml: issue/PR metni \${{ }} ile komuta girmez`, !/run:[^\n]*\$\{\{\s*github\.event\.(issue|comment|pull_request)\.(title|body)/.test(y));
}
const triaj = readFileSync(new URL('../.github/workflows/triaj.yml', import.meta.url), 'utf8');
kontrol('triaj.yml: izinler en az (issues: write, contents: read)', /contents: read/.test(triaj) && /issues: write/.test(triaj) && !/pull-requests: write|contents: write/.test(triaj));

// 10) Bakımcı onayı
kontrol('/onayla ve /reddet komutları ayrıştırılır', T.parseCommand('/onayla') === 'onayla' && T.parseCommand('  /Reddet neden') === 'reddet' && T.parseCommand('onayla') === null && T.parseCommand('bence /onayla') === null);
const onay = (login, body, type = 'User') => { const e = yap({ title: 'x', body: 'y' }); e.context.payload.comment = { body, user: { login, type } }; return e; };
{ const e = onay('serkanice', '/onayla'); e.context.repo.owner = 'serkanice'; await T.runApproval(e);
  kontrol('Sahibin /onayla yorumu: onaylandı etiketi + yorum', e.log.labels.includes('onaylandı') && e.log.comments.length === 1); }
{ const e = onay('yabanci', '/onayla'); e.context.repo.owner = 'serkanice'; await T.runApproval(e);
  kontrol('Başkasının /onayla yorumu yok sayılır', e.log.labels.length === 0 && e.log.comments.length === 0); }
{ const e = onay('serkanice', '/onayla', 'Bot'); e.context.repo.owner = 'serkanice'; await T.runApproval(e);
  kontrol('Bot hesabından gelen komut yok sayılır', e.log.labels.length === 0); }
{ const e = onay('serkanice', '/reddet'); e.context.repo.owner = 'serkanice'; await T.runApproval(e);
  kontrol('/reddet: etiket, yorum ve kapatma', e.log.labels.includes('reddedildi') && e.log.updates.some(u => u.state === 'closed')); }
kontrol('Triyaj yorumu bakımcıyı anar ve komutları anlatır', /cc @serkanice/.test(T.triageComment({ kind: 'bug', missing: [], secret: false, dups: [], owner: 'serkanice' })) && /\/onayla/.test(T.triageComment({ kind: 'bug', missing: [], secret: false, dups: [], owner: 'serkanice' })));

console.log(hata ? `\n${hata} sınama BAŞARISIZ` : '\nTüm triyaj sınamaları geçti');
process.exit(hata ? 1 : 0);

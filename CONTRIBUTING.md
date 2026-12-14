# Katkı rehberi / Contributing

**Türkçe** · [English](#english)

Katkı vermek için kod yazmak gerekmez. En değerli katkılar:

- **Deneyip hata bildirmek.** Özellikle Windows, macOS ve Safari'de. [Hata bildir](../../issues/new/choose)
- **Doğru atıf örneği vermek.** Bir stilde yanlış çıkan kaynağı, resmî kılavuzdaki doğru biçimle birlikte yaz.
- **Üniversite / dergi şablonu bildirmek.** Herkese açık yazım kılavuzunun bağlantısını yaz.
- **Fikir ve soru** için [Tartışmalar](../../discussions); öneri konularına 👍 vererek sırayı belirlemeye yardım et.

## Kodla katkı

Uygulama tek dosyadır (`index.html`), derleme adımı yoktur.

```bash
git clone https://github.com/serkanice/akademik-asistan.git
cd akademik-asistan
python3 serve.py              # http://localhost:8765  (Windows: python serve.py)
node tests/stiller.test.mjs   # testler (yalnızca Node 18+ gerekir)
```

### Yeni atıf stili eklemek
1. `index.html` içinde `const S={…}` makale biçimini, `const ALT={…}` kitap / bölüm / tez / diğer türlerini tanımlar. Mevcut bir stili (ör. `apa`) örnek al.
2. Stili üstteki `#style` seçim kutusuna ekle.
3. `node tests/stiller.test.mjs` çalıştır. Yeni stil anlık görüntüde görünür: çıktıyı **resmî kılavuzla** karşılaştır, sonra `node tests/stiller.test.mjs --update` ile kaydet.
4. PR açıklamasına kılavuzun bağlantısını ve 3-4 doğru örneği yaz.

Anlık görüntü (`tests/anlik-goruntu.txt`) "şu an böyle çıkıyor" kaydıdır, doğruluk kanıtı değildir; doğruluğu kılavuz belirler.

### İlkeler
- **Gizlilik:** Sunucu yok, analitik yok. Yeni bir dış istek eklenecekse nedeni PR'da yazılmalı ve kullanıcıya görünür olmalı.
- **Uydurma yok:** Kaynak ve kural değerleri resmî belgeden gelmeli; "yaklaşık" bir şey ekleniyorsa arayüzde belirtilmeli.
- **Basit kalsın:** Yeni özellik, yeni kullanıcıyı zorlamamalı; gelişmiş seçenekler kapalı bölümde durmalı.

---

## English

You don't need to code to help. The most valuable contributions:

- **Try it and report bugs**, especially on Windows, macOS and Safari ([open an issue](../../issues/new/choose)).
- **Give correct citation examples** from an official guide for any style that looks wrong.
- **Request a university / journal template** with a link to its public style guide.
- **Ideas and questions:** [Discussions](../../discussions); 👍 suggestions to help set the order.

### Code
The app is one file (`index.html`), no build step.

```bash
git clone https://github.com/serkanice/akademik-asistan.git
cd akademik-asistan
python3 serve.py              # http://localhost:8765  (Windows: python serve.py)
node tests/stiller.test.mjs   # tests (Node 18+ only)
```

**Adding a citation style:** define the article format in `S` and books/chapters/theses/other in `ALT` in `index.html` (copy an existing style such as `apa`), add it to the `#style` select, run the tests, compare the new snapshot output against the **official guide**, then save it with `--update`. Put the guide link and 3-4 correct examples in the PR.

**Principles:** no server and no analytics; new network requests must be justified in the PR and visible to users; never invent rule values; keep the first-run experience simple.

## Geri bildirim otomasyonu
Konular otomatik sınıflanır ve eksik bilgi istenir; ayrıntı ve telefondan izleme için [docs/OTOMASYON.md](docs/OTOMASYON.md).

# Akademik Asistan

**Türkçe** · [English](#english)

> **Beta (v0.1).** Uygulama aktif geliştiriliyor. Yalnızca Linux'ta (Chromium tabanlı tarayıcı) denendi; Windows ve macOS'ta denenmedi. Hata görürsen lütfen bildir. Önemli işlerin için aşağıdaki [yedek](#yedek-ve-veriler) bölümünü oku.

![Yaz ekranı: metin, atıf, formül ve kaynakça](docs/yaz.jpg)
![Kaynaklarım: koleksiyonlar](docs/kaynaklarim.jpg)

Ücretsiz, açık kaynaklı, tek dosyalık akademik yazım yardımcısı. Sunucu, kayıt veya kurulum gerektirmez; tarayıcıda çalışır. Verilerin (kütüphane, metin, ayarlar) yalnızca tarayıcında saklanır.

## Özellikler

- **Literatür tarama:** [OpenAlex](https://openalex.org) (250 milyondan fazla eser, ücretsiz) ile arama; konuya uygunluk, atıf sayısı veya yeniliğe göre sıralama; açık erişim filtresi.
- **Kütüphane:** Makale ekleme (arama sonucundan veya DOI ile). **Zotero, Mendeley, EndNote ve benzeri programlardan içe aktarma:** BibTeX (`.bib`), RIS (`.ris`) ve CSL JSON dosyaları; çift kayıtlar atlanır. BibTeX, RIS ve JSON olarak dışa aktarma. Kaynak türleri: dergi makalesi, kitap, kitap bölümü/bildiri, tez, diğer.
- **Atıflı yazım:** Metne `{{kaynak}}` ekle; atıf, dipnot ve kaynakça seçili stile göre otomatik üretilir. Stiller: APA 7, İSNAD, MLA 9, Chicago (yazar-yıl), Harvard, IEEE.
- **Kütüphane araçları:** arama ve sıralama, kaynak başına özel not (yalnızca tarayıcıda), koleksiyonlar. **Yazarken:** kelime sayısı, **✔ Kaynakları kontrol et** (eksik / kullanılmayan atıflar), açık ve koyu tema.
- **Yazarken kaynak öner:** Yaz ekranında imleç bir cümledeyse (ya da metin seçiliyse) **🔎 Kaynak öner**: seçili yapay zeka modeli cümleden İngilizce arama terimleri üretir (model yoksa anahtar kelime yöntemi), OpenAlex'ten 6 gerçek makale önerilir; tek tıkla kütüphaneye ekleyip cümle sonuna atıf koyar. Yazı üretmez, kaynak uydurmaz.
- **Matematik:** LaTeX (`$...$`, `$$...$$`), otomatik denklem numarası, `\label{}` / `\eqref{}` ile gönderme.
- **Word'e aktar:** **⬇ İndir → Word (.docx)**: yazın, Şablon ayarlarına göre (yazı tipi, punto, kenar boşlukları, sayfa numarası, kapak) Word/LibreOffice dosyası olur. İSNAD dipnotları gerçek Word dipnotu olur. Formüller numaralı satırlar olarak gelir ama düzenlenebilir Word formülü değildir; atıf ve kaynakça düz metindir.
- **Şablon:** `.docx`, `.pdf` veya `.tex` yazım kılavuzunu yükle; kenar boşlukları, yazı tipi, punto ve satır aralığı otomatik doldurulur. Yazılı kurallar için yapay zeka kullanılır. PDF çıktısı bu kurallara göre alınır.
- **PDF'e soru sor:** Kendi PDF'ine soru sor. Model seçimi sana ait:
  - İnternet: Anthropic (Claude), OpenAI, Google Gemini, OpenRouter
  - Kendi bilgisayarın: llama.cpp, Ollama, LM Studio, Basalt veya OpenAI uyumlu herhangi bir sunucu

## Arayüz (dört bölüm)

- **✍️ Yaz:** Açılış ekranı. Yaz, imleci bir cümleye koy, **🔎 Kaynak öner**'e bas, **Atıf koy**'a bas. Atıf ve kaynakça kendiliğinden hazırlanır. Atıflar `{{malik2024exploring}}` gibi okunur anahtarlarla girer (eski `{{W…}}` belgeler çalışmaya devam eder).
- **📚 Kaynaklarım:** Makale ara, DOI ekle, Zotero/Mendeley'den aktar, kaynakça ve dışa aktarma (BibTeX, RIS, JSON, LaTeX `\bibitem`) burada.
  - **Koleksiyonlar:** Kaynaklarını konu veya ilgi alanına göre ayır (örn. *Giriş*, *Yöntem*, *Tez-1*). Bir kaynak birden fazla koleksiyonda olabilir; kaynak kartındaki etiketlere tıklayarak ekle/çıkar. Bir koleksiyon seçiliyken eklediğin makaleler otomatik o koleksiyona girer, Yaz ekranındaki kaynak listesi de o koleksiyona daralır. Koleksiyon silinince kaynaklar silinmez. Zotero/Mendeley dosyaları koleksiyon adı taşımaz; bu yüzden her dosya, dosya adıyla bir koleksiyon olur (Zotero'da her koleksiyonu ayrı dışa aktar). JSON yedeği koleksiyonları da saklar. Kaynakça, koleksiyondan bağımsız olarak metinde atıf yapılan kaynaklardan üretilir.
- **💬 PDF'e Sor:** PDF'e soru sor (yapay zeka gerekir).
- **⚙️ Ayarlar:** Yapay zeka seçimi, OpenAlex anahtarı, tez/dergi sayfa düzeni (şablon) ve kapak. Hepsi isteğe bağlıdır; yapay zeka varsayılan olarak kapalıdır ve arama, atıf ve kaynakça onsuz çalışır.

## Kullanım

**1. Doğrudan tarayıcıda:** GitHub Pages adresini aç (depo ayarlarından etkinleştirilir). İlk açılışta **📘 Örnek projeyi yükle** düğmesiyle hazır bir metin, üç kaynak ve bir formül görebilirsin.

**2. Kendi bilgisayarında (yerel modelle kullanmak için önerilir; metnin cihazından çıkmaz):**

```bash
git clone https://github.com/serkanice/akademik-asistan.git
cd akademik-asistan
python3 serve.py            # http://localhost:8765
```

Windows'ta komut çoğunlukla `python serve.py` ya da `py serve.py` olur ([Python 3](https://www.python.org/downloads/) kurulu olmalı); macOS ve Linux'ta genellikle `python3 serve.py` yeter. Sonra tarayıcıda `http://localhost:8765` adresini aç.

`serve.py` yalnızca Python 3 ister. Sayfayı yayınlar ve `/v1` isteklerini yerel modele aktarır (varsayılan `127.0.0.1:8080`; farklı port için `python3 serve.py 11434`). Böylece tarayıcının CORS engeli olmadan yerel modeli kullanabilirsin. PDF'e Sor sekmesinde **"serve.py üzerinden"** seçeneğini seç.

## Zotero / Mendeley'den aktarma

- **Zotero:** Koleksiyona sağ tık → *Koleksiyonu Dışa Aktar* → biçim **CSL JSON** (en güvenlisi; BibTeX ve RIS de olur) → kaydet. “Dosyaları dışa aktar” kutusunu işaretleme. Sonra Kaynaklarım'da **Zotero / Mendeley'den aktar**.
- **Mendeley:** Kaynakları seç → *File → Export* → BibTeX veya RIS.
- Yalnızca künye bilgisi aktarılır; PDF, not ve etiketler gelmez.

## LaTeX / Scientific WorkPlace / BibTeX tabanlı editörlerle kullanma

1. Kaynaklarım → *Kaynakça listesi ve dışa aktarma* bölümünde **BibTeX (.bib)** ile bir `.bib` dosyası al ve `.tex` dosyanın yanına koy. Her kaynağın kalıcı bir anahtarı vardır (Zotero'dan geldiyse Zotero'nun anahtarı korunur); yeni anahtarlar `soyad+yıl+ilkkelime` biçimindedir ve değişmez.
2. Her kaynağın yanındaki **\cite kopyala** düğmesiyle atıf komutunu alıp belgene yapıştır, sonunda `\bibliographystyle{plain}` ve `\bibliography{dosyaadi}` kullan.
3. **Elle yazılmış kaynakçası olan belgeler (ör. Scientific WorkPlace “Manual”):** Kaynaklarım → **Zotero / Mendeley'den aktar** ile `.tex` dosyasını seç; içindeki `\bibitem{anahtar} …` kaynakları anahtarlarıyla birlikte aktarılır (anahtarlar korunur, mevcut `\cite`'ler bozulmaz). Serbest metin olarak gelirler; “Yapay zekayla ayrıştır” düğmesi (seçili modelle) yazar/başlık/dergi/yıl alanlarına ayırır, çıktıyı kontrol et. Kaynakça sekmesindeki **LaTeX \bibitem listesi kopyala** ile yeni kaynakları ekleyebilirsin; “İçe aktarılanların özgün metnini koru” açıkken eski kaynakların metni aynen yazılır.
4. “Türkçe harfleri LaTeX komutuna çevir” seçeneği (varsayılan açık) ş, ğ, ı gibi harfleri `{\c{s}}` gibi komutlara çevirir; klasik BibTeX ve eski kodlamalı (ör. SWP'nin cp1254) belgelerle en güvenlisi budur.

## Yedek ve veriler

Metnin, kaynakların, koleksiyonların ve ayarların **yalnızca bu tarayıcıda** saklanır. Tarayıcı verilerini temizlersen ya da başka bir bilgisayara geçersen kaybolur. **Ayarlar → Verilerim ve yedek → Tüm projeyi yedekle** (ya da Yaz ekranında *⬇ İndir…* → *Tüm proje yedeği*) ile bir `.json` dosyası al; aynı yerden geri yüklersin. API anahtarların yedeğe girmez. Metni ayrıca `.txt` ya da biçimli `.html` (Word / LibreOffice'te açılır; formüller görünmeyebilir) olarak indirebilirsin.

## Gizlilik ve güvenlik

- **Sunucu yok, veri toplama yok:** metnin ve kütüphanen yalnızca tarayıcında durur; geliştirici hiçbir şey görmez. Ama sayfa tamamen "dışarı hiç bağlanmaz" değildir:

| Ne zaman | Ne gider | Kime |
|---|---|---|
| Sayfa açılırken | Yazı/formül ve dosya okuma kütüphanelerinin indirilmesi (IP adresin görünür) | jsDelivr (CDN) |
| Makale ararken | Arama sözcükleri (+ varsa OpenAlex anahtarın) | OpenAlex |
| Yapay zeka açıksa | PDF metni, sorular, cümleler | Seçtiğin sağlayıcı ya da kendi yerel modelin |

  Yayımlanmamış makale, etik kurul/katılımcı verisi ve hakem metnini bulut sağlayıcıya gönderme. Aynı bilgi uygulamada **Ayarlar → Verilerim nereye gidiyor?** altında da yazar.
- **İçe aktarılan dosyalar güvenilmez sayılır:** `.bib/.ris/.json/.tex`, yedek dosyası ve OpenAlex verisi alan alan doğrulanır (kimlik, yıl, bağlantı vb.); `javascript:` bağlantıları ve HTML içeren alanlar temizlenir. Yine de tanımadığın birinden gelen bir yedek dosyasını açma.
- İnternet sağlayıcısı seçersen PDF metni ve sorun **o şirketin sunucularına gönderilir**. Gizli metinler için yerel modeli kullan.
- API anahtarları varsayılan olarak yalnızca açık sekmede tutulur; "hatırla" işaretlenirse tarayıcı deposuna yazılır. Anahtar yalnızca seçtiğin sağlayıcıya gönderilir. Paylaşılan bilgisayarlarda hatırlama.
- OpenAlex anahtarsız kullanımda günlük kotayı aynı IP'yi paylaşanlarla bölüşür; ücretsiz [anahtar](https://openalex.org/settings/api) alıp Ayarlar → Makale arama bölümüne girebilirsin.

## Bilinen sınırlar

- KaTeX, pdf.js ve JSZip kütüphaneleri sabit sürümle CDN'den yüklenir ve içerik doğrulaması (SRI) yapılır: dosya değişmişse tarayıcı çalıştırmaz. İlk kullanımda internet gerekir.
- Yalnızca Linux'ta denendi. Safari'de yerel modele bağlanma ve yazdırma ayrıntıları farklı olabilir.
- Tek belge: şimdilik yalnızca bir yazı alanı var (tez bölümleri için ayrı belge sonraki sürüme kaldı).
- Kaynak önerisinde yapay zeka kapalıyken Türkçe metinden arama güçsüzdür (Türkçe çekimli kelimeler İngilizce makale başlıklarıyla eşleşmez); yapay zekalı arama terimi üretimi önerilir. Öneriler alakalı olsa da her makaleyi atıf yapmadan önce kendin oku.
- Şablon okuma ölçüm ve yapay zeka yorumuna dayanır, hata yapabilir; sonucu kılavuzla karşılaştır. Taranmış (görüntü) PDF'lerden değer çıkmaz.
- İçe aktarma yalnızca künye bilgisini alır; Zotero/Mendeley'deki PDF dosyaları, notlar ve etiketler gelmez.
- Atıf biçimleri yaygın kurallara göre yazıldı; resmî kılavuzla (özellikle İSNAD) doğrula.
- Yazdırma ile PDF alırken sayfa numarası tarayıcıya bağlıdır.
- İnternetteki bir sayfadan `localhost`taki modele bağlanmak tarayıcıya ve sunucunun CORS iznine bağlıdır (Safari engelleyebilir). Bunun için `serve.py` kullan.

## GitHub Pages ile yayınlama

Depo → **Settings → Pages → Deploy from a branch → `main` / `(root)`**. Birkaç dakika sonra `https://serkanice.github.io/akademik-asistan/` açılır.

## Katkı ve lisans

Bu proje **yaşayan bir projedir**: geri bildirimlerle düzenli olarak iyileştirilir.

- 🐞 **Hata mı buldun?** [Hata bildir](../../issues/new/choose) (işletim sistemi ve tarayıcıyı yazman yeter).
- 💡 **Fikrin mi var?** [Özellik öner](../../issues/new/choose) ya da [Tartışmalar](../../discussions). Aynı öneriye 👍 vererek sırayı belirlemeye yardım et.
- 📚 **Yanlış çıkan bir atıf stili ya da eksik bir üniversite şablonu mu var?** Resmî kılavuzun bağlantısıyla bildir; ekleyelim.
- 🗺️ [Yol haritası](ROADMAP.md) · 📝 [Sürüm notları](CHANGELOG.md) · 🤝 [Katkı rehberi](CONTRIBUTING.md) (kod yazmadan da katkı verilebilir)
- Testler: `node tests/stiller.test.mjs` (yalnızca Node gerekir). Her değişiklikte GitHub Actions bu testleri çalıştırır.

Lisans: [MIT](LICENSE).

---

## English

> **Beta (v0.1).** Tested on Linux (Chromium-based browsers) only; not yet tested on Windows or macOS. Please report issues. Read the *Backup* note below.

Free, open-source, single-file academic writing helper. No server, sign-up, or install: it runs in your browser and your data (library, text, settings) stays there.

### Features

- **Literature search** via [OpenAlex](https://openalex.org) (250M+ works, free), sorted by relevance, citations, or date; open-access filter.
- **Library:** add papers from results or by DOI. **Import from Zotero, Mendeley, EndNote etc.** via BibTeX, RIS or CSL JSON files (duplicates are skipped). Export BibTeX, RIS, JSON. Source types: journal article, book, chapter/conference paper, thesis, other.
- **Cited writing:** insert `{{source}}` placeholders; in-text citations, footnotes and the bibliography are generated for the selected style (APA 7, İSNAD, MLA 9, Chicago author-date, Harvard, IEEE).
- **Library tools:** search and sort, private per-source notes (browser only), collections. **While writing:** word count, **✔ Check sources** (missing / unused citations), light and dark theme.
- **Source suggestions while writing:** put the cursor in a sentence (or select text) and press **🔎 Kaynak öner**: your chosen AI model writes English search queries (keyword fallback without a model), OpenAlex returns 6 real papers, one click adds it to your library and inserts the citation at the end of the sentence. It never writes text or invents references.
- **Math:** LaTeX (`$...$`, `$$...$$`), automatic equation numbers, `\label{}` / `\eqref{}` cross-references.
- **Export to Word:** **⬇ İndir → Word (.docx)** writes your text with the Template settings (font, size, margins, page numbers, cover page). İSNAD notes become real Word footnotes. Equations are numbered lines but not editable Word equations; citations and the reference list are plain text.
- **Templates:** upload a `.docx`, `.pdf` or `.tex` style guide; margins, font, size and line spacing are filled in automatically (AI reads the written rules). Print to PDF with those settings.
- **Ask your PDF:** bring your own model: Anthropic, OpenAI, Google Gemini, OpenRouter, or a local server (llama.cpp, Ollama, LM Studio, Basalt, any OpenAI-compatible endpoint).

### Usage

Open the GitHub Pages site, or run it locally to keep text on your machine with a local model:

```bash
git clone https://github.com/serkanice/akademik-asistan.git
cd akademik-asistan
python3 serve.py            # http://localhost:8765
```

On Windows the command is usually `python serve.py` or `py serve.py` (install [Python 3](https://www.python.org/downloads/) first); on macOS and Linux `python3 serve.py` is typical. Then open `http://localhost:8765`.

`serve.py` needs only Python 3. It serves the page and forwards `/v1` requests to your local model (default `127.0.0.1:8080`; pass another port as the first argument), avoiding browser CORS limits. Choose **"serve.py"** in the model picker.

### Backup

Your text, library, collections and settings live **only in this browser** and are lost if you clear browser data or switch computers. Use **Settings → Verilerim ve yedek → Tüm projeyi yedekle** (or *⬇ İndir…* on the writing screen) to save a `.json`, and restore it from the same place. API keys are never included. You can also download the text as `.txt` or formatted `.html` (opens in Word / LibreOffice; formulas may not show).

### Privacy

No backend and no data collection by the developer, but the page does make network requests: jsDelivr (library files; your IP is visible), OpenAlex (search terms, plus your key if set) and, if you enable AI, the provider you choose (or your local model). Imported files, backups and API data are validated field by field (ids, years, URLs). With a cloud provider, your PDF text and questions are sent to that provider; use a local model for confidential text. API keys are kept per-tab by default and only sent to the provider you choose.

### Limitations

CDN libraries (KaTeX, pdf.js, JSZip) are pinned to exact versions and verified with SRI hashes; they need internet on first use. Tested on Linux only; Safari may differ for local-model access and printing. Single document only for now. Template detection is measurement plus AI interpretation and can be wrong: verify against the official guide. Scanned PDFs are not supported. Import brings bibliographic data only (no PDFs, notes or tags). Citation formats follow common conventions; verify against official guides.

License: [MIT](LICENSE).

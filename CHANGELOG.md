# Sürüm notları / Changelog

## Yayınlanmamış: erişilebilirlik ve açılış
- **Erişilebilirlik:** Tüm giriş alanlarına ekran okuyucu adı verildi; "İçeriğe geç" bağlantısı, gezinmede `aria-current`, görünür klavye odak halkası (≥3:1) ve daha koyu ikincil metin rengi (≥5,9:1). Bölüm değişince odak yeni bölümün başlığına gidiyor.
- **Açılış:** Sayfa başlığı ve açıklaması, paylaşım önizlemesi (Open Graph) ve ilk ekranda tek cümlelik vaat. Gizlilik ifadesi doğru: yazılar tarayıcıda kalır, arama terimleri OpenAlex'e, yapay zeka açıksa ilgili metin seçilen sağlayıcıya gider.
- Statik denetimler `tests/erisim.test.mjs` içinde, CI'da çalışır.

## Yayınlanmış: atıf doğruluğu
- **Yazar adları:** "Ludwig van Beethoven" artık APA'da "van Beethoven, L.", Chicago/MLA'da "Beethoven, Ludwig van"; "Jean-Paul Sartre" → "J.-P."; "Smith, Jr., John" → "Smith, J., Jr."; "Vincent Van Gogh" soyadın parçası sayılır. Atıf anahtarı önek olmadan soyadla üretilir.
- **Boş alanlar:** Yazarsız kaynaklar başlıkla başlıyor (metin içi atıfta da kısa başlık); yazarsız/DOI'siz/dergisiz kaynaklarda artık başta nokta, çift noktalama ya da "undefined" çıkmıyor (23.040 alan kombinasyonuyla taranıyor). Başlık "?" ile bitiyorsa ikinci nokta eklenmiyor.
- **Stil düzeltmeleri:** Chicago'da 10'dan çok yazarda ilk 7 + "et al."; İSNAD bölüm sayfa aralığı makaleyle tutarlı (kısa tire); Chicago tez ("PhD diss.") çift nokta.
- **İçe aktarma:** Kapanmayan `{` içeren BibTeX kaydı artık bir sonrakini yutmuyor; atlanan kayıtlar satır numarasıyla bildiriliyor. `@string` ve `#` birleştirme destekleniyor. ER satırı eksik RIS kaydı kaybolmuyor.

## Yayınlanmış (main): güvenlik ve veri kaybı
- **Güvenlik:** İçe aktarılan dosyalar (.bib/.ris/.json/.tex), yedekler, OpenAlex ve yapay zeka çıktısı artık alan alan doğrulanıyor (kimlik, yıl, bağlantı, DOI, şablon değerleri). `javascript:` bağlantıları ve HTML içeren alanlar sayfaya giremiyor. İçerik Güvenlik Politikası (CSP) eklendi. `serve.py` yalnızca kendi adresinden gelen istekleri ve yalnızca `/v1/` yolunu aktarıyor (DNS rebinding / başka siteden istek koruması).
- **Veri kaybı:** Yazı ekranında "Henüz yedek almadın / son yedek N gün önce" şeridi; tarayıcı depolamaya yazamazsa kalıcı uyarı; bozuk kayıtlı veri sayfayı çökertmiyor, ".bak" olarak saklanıyor.
- **Gizlilik metinleri:** "veri çıkmaz / tam gizlilik" ifadeleri doğrulandı; Ayarlar'da "Verilerim nereye gidiyor?" ve README'de veri akışı tablosu.

## v0.1.0-beta
İlk herkese açık sürüm.

- **Yaz:** atıf, dipnot ve kaynakça otomatik (APA 7, İSNAD, MLA 9, Chicago, Harvard, IEEE); LaTeX formül, otomatik denklem numarası, `\label`/`\eqref`; PDF ve metin indirme.
- **Kaynak öner:** cümleden gerçek makale önerisi (OpenAlex); yapay zeka isteğe bağlı.
- **Kaynaklarım:** makale arama, DOI ile ekleme, **koleksiyonlar**, Zotero/Mendeley (BibTeX, RIS, CSL JSON) ve LaTeX `\bibitem` içe aktarma, BibTeX/RIS/JSON dışa aktarma.
- **PDF'e sor:** kendi modelinle (Claude, OpenAI, Gemini, OpenRouter, llama.cpp, Ollama, LM Studio).
- **Şablon:** `.docx` / `.pdf` / `.tex` kılavuzundan sayfa düzenini okuma.
- **Yedek:** tüm projeyi yedekleme ve geri yükleme.
- Bilinen sınırlar için README'ye bak. Yalnızca Linux'ta denendi.

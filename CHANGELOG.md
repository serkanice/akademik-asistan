# Sürüm notları / Changelog

## Yayınlanmamış
- **Yeni görünüm:** sıcak tonlu açılış sayfası (vaat, örnek önizleme, altı özellik kartı, üç adım), serif başlıklar, yeni logo, **koyu tema** (otomatik ya da 🌓 düğmesiyle), alt bilgide "Tanıtımı göster".
- **Kütüphane:** arama (başlık, yazar, dergi, not; çok kelimeli, Türkçe karakter duyarsız), sıralama (eklenme, yıl, yazar, başlık), kaynak başına **not** (yalnızca tarayıcıda, kaynakçaya ve .bib/.ris çıktısına girmez, yedeğe girer).
- **Yaz:** kelime sayısı ve okuma süresi; **✔ Kaynakları kontrol et** (kütüphanede olmayan atıflar, atıf yapılmayan kaynaklar, eksik künyeli kaynaklar).
- **Bakımcı onayı:** konu açılınca e-posta; `/onayla` ya da `/reddet` yazınca etiketleme (`docs/OTOMASYON.md`).
- **Geri bildirim otomasyonu** (`docs/OTOMASYON.md`): konu açılınca sınıflama, eksik bilgi isteme, sır benzeri metni silme, benzer konu önerme; 14 gün sessiz kalan "bilgi bekleniyor" konuları kapatma; her pazartesi "Haftalık özet"; isteğe bağlı yapay zeka ön değerlendirmesi (anahtar yoksa kapalı). Kod değiştirmez.
- **Hata düzeltmesi:** "Hata bildir" şablonu geçersiz YAML olduğu için GitHub'da görünmüyor olabilirdi; düzeltildi. Şablonda adı geçen etiketler (hata, öneri, şablon, stil) depoda yoktu; oluşturuldu.
- Tüm GitHub Actions eylemleri tam SHA'ya sabitlendi.
- **Geri al / ileri al:** Yaz ekranında **↶ Geri** ve **↷ İleri** düğmeleri; klavyede **Ctrl+Z** (geri), **Ctrl+Y** ya da **Ctrl+Shift+Z** (ileri), macOS'ta ⌘ ile. Atıf, formül ve Yunan harfi eklemeleri de tek adımda geri alınır.
- **Yunan harfi seçici:** "Yunan harfleri" düğmesi artık panel açar; 26 küçük ve 10 büyük harften (varyantlar dahil) istediğini seç. Formülün dışındaysa `$\alpha$`, içindeyse `{\alpha}` olarak imlecin yerine eklenir; panel açık kalır, Esc ile kapanır.

## v0.1.1-beta (2026-12-14)

### Mobil düzen
- Dar ekranlarda (≤860 px) Yaz ve Önizleme alt alta değil, **✍️ Yaz / 👁 Önizleme** geçişiyle tek bölme olarak gösterilir; masaüstü düzeni değişmedi.

### Word (.docx) dışa aktarma
- **⬇ İndir → Word (.docx):** Yazı, Şablon sekmesindeki yazı tipi, punto, satır aralığı, kenar boşlukları, iki yana yaslama, sayfa numarası ve kapak sayfasıyla Word dosyası olur. LibreOffice ve Word'de açılır.
- **İSNAD dipnotları gerçek Word dipnotudur** (sayfa altında, numaralı). Kaynakça asılı girintili.
- **Denklemler** numaralı satırlar olarak gelir; LaTeX okunur Unicode'a çevrilir (üs, alt indis, Yunan harfleri, kesir, kök, integral, toplam). Düzenlenebilir Word formülü (OMML) değildir.
- Atıf ve kaynakça düz metindir; Word'de stil değiştirince güncellenmez.
- Sınamalar: `tests/docx.test.mjs` (paket yapısı, kaçışlar, dipnotlar, denklem numaraları) CI'da çalışır; çıktılar ayrıca LibreOffice ile PDF'e çevrilip gözle denendi.

### Erişilebilirlik ve açılış
- **Erişilebilirlik:** Tüm giriş alanlarına ekran okuyucu adı verildi; "İçeriğe geç" bağlantısı, gezinmede `aria-current`, görünür klavye odak halkası (≥3:1) ve daha koyu ikincil metin rengi (≥5,9:1). Bölüm değişince odak yeni bölümün başlığına gidiyor.
- **Açılış:** Sayfa başlığı ve açıklaması, paylaşım önizlemesi (Open Graph) ve ilk ekranda tek cümlelik vaat. Gizlilik ifadesi doğru: yazılar tarayıcıda kalır, arama terimleri OpenAlex'e, yapay zeka açıksa ilgili metin seçilen sağlayıcıya gider.
- Statik denetimler `tests/erisim.test.mjs` içinde, CI'da çalışır.

### Atıf doğruluğu
- **Yazar adları:** "Ludwig van Beethoven" artık APA'da "van Beethoven, L.", Chicago/MLA'da "Beethoven, Ludwig van"; "Jean-Paul Sartre" → "J.-P."; "Smith, Jr., John" → "Smith, J., Jr."; "Vincent Van Gogh" soyadın parçası sayılır. Atıf anahtarı önek olmadan soyadla üretilir.
- **Boş alanlar:** Yazarsız kaynaklar başlıkla başlıyor (metin içi atıfta da kısa başlık); yazarsız/DOI'siz/dergisiz kaynaklarda artık başta nokta, çift noktalama ya da "undefined" çıkmıyor (23.040 alan kombinasyonuyla taranıyor). Başlık "?" ile bitiyorsa ikinci nokta eklenmiyor.
- **Stil düzeltmeleri:** Chicago'da 10'dan çok yazarda ilk 7 + "et al."; İSNAD bölüm sayfa aralığı makaleyle tutarlı (kısa tire); Chicago tez ("PhD diss.") çift nokta.
- **İçe aktarma:** Kapanmayan `{` içeren BibTeX kaydı artık bir sonrakini yutmuyor; atlanan kayıtlar satır numarasıyla bildiriliyor. `@string` ve `#` birleştirme destekleniyor. ER satırı eksik RIS kaydı kaybolmuyor.

### Güvenlik ve veri kaybı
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

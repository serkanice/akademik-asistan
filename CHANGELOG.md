# Sürüm notları / Changelog

## Yayınlanmamış (v0.1.1 adayı): güvenlik ve veri kaybı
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

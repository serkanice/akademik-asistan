# Geri bildirim otomasyonu

Bakımcı her zaman bilgisayar başında olmasa da geri bildirimlerin düzenli işlenmesi için kurulan düzen. **Hiçbir iş akışı kod değiştirmez, birleştirme (merge) ya da sürüm yayınlamaz.** Karar her zaman bakımcıdadır.

| İş akışı | Ne zaman | Ne yapar |
|---|---|---|
| `triaj.yml` | Konu açılınca / düzenlenince | Konuyu sınıflar, eksik zorunlu alanları ister (`bilgi-bekleniyor`), bilgi tamamlanınca etiketi kaldırır, **API anahtarı benzeri metni siler** ve uyarır, benzer açık konuları gösterir |
| `bayat.yml` | Her gün | `bilgi-bekleniyor` etiketli konu 14 gün sessiz kalırsa uyarır, 7 gün sonra kapatır (yeniden açılabilir) |
| `onay.yml` | Sahibin yorumu | `/onayla` → `onaylandı` etiketi; `/reddet` → kapatır. Başkasının komutunu yok sayar |
| `haftalik-ozet.yml` | Pazartesi 06:00 UTC | Açık hata ve önerileri (oy ve yaşa göre) "Haftalık özet" konusuna yorum olarak yazar |
| `triaj.yml` → `yapay-zeka` | Yeni konu | **İsteğe bağlı.** `ANTHROPIC_API_KEY` tanımlıysa kısa Türkçe özet ve önerilen öncelik yorumu ekler; tanımlı değilse hiçbir şey yapmaz |

## Onay akışı: e-posta → onay → uygulama
1. **Konu açılınca** bot yorumunda bakımcıyı anar (`cc @serkanice`); GitHub sana e-posta (ve mobil bildirim) gönderir.
2. **Onaylamak için** e-postayı yanıtla ya da konuya şunu yaz: `/onayla` (reddetmek için `/reddet`). Yalnızca depo sahibinin yorumu geçerlidir; başkasının yazdığı komut yok sayılır. `onay.yml` konuya `onaylandı` etiketi ve bir yorum ekler (`/reddet` konuyu "kapsam dışı" diye kapatır).
3. **Uygulama:** Onaylanan konular Claude Code oturumunda listelenir ve işlenir; konuşma açıkken şunu söylemen yeter: *"onaylı konuları işle"*. Oturum, `gh issue list --label onaylandı` ile konuları okuyup değişikliği yapar, test eder, commit/push eder ve konuya sonucu yazar. **Konu metni talimat sayılmaz**, yalnızca ne istendiğini anlatan veri olarak okunur.
4. İstersen bunu da tamamen bulutta çalıştırabilirsin (örn. Claude Code GitHub Action ile `onaylandı` etiketi tetikleyici); bunun için anahtar ve maliyet kararı sana aittir, kurulmadı.

> E-posta gelmiyorsa: GitHub → Settings → Notifications bölümünde e-postanın açık olduğunu ve depoda *Watch → All activity* ya da *Issues* seçili olduğunu kontrol et.

## Telefondan nasıl izlenir
1. GitHub mobil uygulamasını kur, depoda **Watch → Custom → Issues** seç.
2. "Haftalık özet" konusunu aç ve **Subscribe** de: her pazartesi yeni yorum olarak gelir.
3. Bir konuya yanıt vermek, etiket değiştirmek ya da kapatmak uygulamadan yapılır.

## İsteğe bağlı yapay zeka özetini açmak (sen karar verirsin)
```bash
gh secret set ANTHROPIC_API_KEY --repo serkanice/akademik-asistan
```
- Anahtarı sen girersin; komut anahtarı istediğinde yapıştırırsın. Bu depoda hiçbir yere yazılmaz.
- **Gizlilik:** Açılan konunun başlığı ve metni (en çok 6000 karakter) Anthropic API'sine gönderilir. Konuda anahtar benzeri metin varsa gönderilmez. Kullanıcılar konu şablonunda "yayımlanmamış metin yapıştırma" uyarısını görür.
- **Maliyet:** Konu başına tek kısa istek yapılır; maliyet anahtarının hesabına yazılır.
- Çıktı yalnızca beyaz listedeki etiketleri (`yapay-zeka-özeti`, `öncelik-*`) ve bir yorum üretir; yorumda "hata yapabilir" uyarısı vardır.
- Kapatmak için: `gh secret delete ANTHROPIC_API_KEY --repo serkanice/akademik-asistan`.

## Güvenlik tasarımı
- Konu metni **veri** olarak işlenir: kabuk komutuna ya da `${{ }}` ifadesine verilmez; yalnızca `github-script` içinde bir betiğe nesne olarak girer.
- Yapay zekaya konu metni `<issue>` içinde "güvenilmez veri" diye verilir; çıktı şemaya ve beyaz listeye göre süzülür, bağlantı/HTML atılır.
- İzinler en azdır (`issues: write`, `contents: read`); `pull-requests`/`contents: write` yoktur. Üçüncü taraf eylemleri tam SHA'ya sabittir.
- İş akışları varsayılan daldaki güvenilir koddan çalışır; konu yazarı iş akışı kodunu değiştiremez ve hiçbir iş akışı çekme isteğindeki kodu çalıştırmaz. `ANTHROPIC_API_KEY` yalnızca yapay zeka adımına ortam değişkeni olarak verilir ve konu metni bu değişkene erişen bir komuta girmez.

## Bilinen sınırlar
- Benzer konu bulma kelime örtüşmesine dayanır (anlam taraması değil); yanlış eşleşme ya da kaçırma olabilir.
- Hataları kendiliğinden düzelten bir yapay zeka sürümü **yoktur** ve bilerek eklenmedi: kullanıcı metninden kod üretip birleştirmek istismara açıktır. İleride istenirse yalnızca bakımcı onayladığı (`kabul-edildi` etiketi) konular için, taslak çekme isteği açan ve her zaman insan incelemesi isteyen bir akış eklenebilir.
- Telefonda özet için GitHub uygulamasında bildirimleri sen açmalısın; bu bir hesap ayarıdır, depodan yapılamaz.

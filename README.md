# Türkiye Tarih Gezgini

Üç boyutlu dünya küresinde 36 ülkeden 290 tarihi ve turistik yeri gezdiren, sesli sanal gezi uygulaması. Türkiye'den 44 ilde 115 yer, 35 ülkeden beşer yer.

## Neler var

- **Ülkeler:** İtalya, İspanya, Yunanistan, Fransa, İngiltere, İskoçya, İsviçre, Norveç, Rusya, Azerbaycan, Ermenistan, Türkmenistan, Kazakistan, Hindistan, Çin, Japonya, Güney Kore, İran, Suriye, Mısır, Amerika, Meksika, Brezilya, Arjantin, Afganistan, Pakistan, Bangladeş, İrlanda, Finlandiya, Romanya, Bosna Hersek, Kosova, Bulgaristan, Hong Kong, Arnavutluk. Üstteki ülke düğmesinden seç ya da haritada renkli bir ülkeye dokun. Her yerde 3B sahne, drone, yürüme, üç sesli anlatım, bilgi noktaları, fotoğraf ve kelime takibi vardır.
- **Dünya küresi:** Türkiye gerçek yerinde, dünya üzerinde durur. Sürükleyerek çevir, iki parmakla yaklaş ve yönünü değiştir. Düğmeler sağa, sola, yukarı, aşağı götürür.
- **Zaman çizgisi:** Taş Çağı'ndan Cumhuriyet'e on çağ. Kaydırınca haritada yalnızca o çağın yerleri kalır.
- **Tarihî rotalar:** İpek Yolu, Evliya Çelebi'nin yolu, Mimar Sinan'ın izinde ve Millî Mücadele. Yolcu haritada ilerler, 35 durakta kısa anlatım dinlenir.
- **Kelime takibi:** Okunan İngilizce kelime sarı, Türkçe kelime yeşil olur.
- **Kazı oyunu:** Göbeklitepe, Zeugma, Alacahöyük, Kültepe ve Sardes'te mala ve fırçayla eser çıkarma.
- **Tapınağı kur:** Assos'ta Dor, Priene'de İyon, Side'de Korint düzeninde sütun ve çatı parçalarını yerine koyma.
- **Yanımda ne var?** Konuma ya da seçilen ile göre en yakın 8 yer. Konum cihazdan dışarı gönderilmez. Yalnızca https adreslerinde çalışır (GitHub Pages uygundur).
- **Eskiden ve bugün:** 49 yerde tek düğmeyle yıkık ve sağlam hali.
- **Konuşan karakterler:** Mimar Sinan, Nene Hatun, Evliya Çelebi ve 17 kişi daha. Her birine üç hazır soru sorabilirsin. Sözleri canlandırmadır, tarihî alıntı değildir.
- **Uçak yolculuğu:** Bir yere dokununca son gezdiğin yerden (ya da izin verirsen konumundan) oraya uçak rotası çizilir. Geç düğmesiyle atlanır, Uçak düğmesiyle kapatılır.
- **Ses:** Hoparlör düğmesinden kısılır, açılır, tamamen kapatılır. iPhone ve iPad ses kısmaya izin vermediği için orada yalnızca kapatma çalışır.
- **Saydam düğmeler:** Ayarlar bölümünden %0 ile %85 arasında ayarlanır.
- **Dokunmatik kullanım:** Harita, drone, yürüyüş ve oyunlar telefonda, tablette ve akıllı tahtada yalnızca dokunarak kullanılır.
- **Video çekme ve düzenleme:** Video düğmesiyle gezi, drone, yürüyüş ya da uçak yolculuğu kaydedilir. Stüdyoda kayıtlar katman katman dizilir, bölünür, kırpılır, hızı ve sesi değiştirilir. Yazı, altyazı, geçiş, renk, fon müziği (8 hazır parça) ve kendi sesin eklenir. YouTube 16:9, Reels/Shorts 9:16, Instagram 4:5 ve kare ölçülerinde MP4, WebM, GIF ya da WAV olarak cihaza kaydedilir.
- **Bilgi noktaları:** Yapıların üzerinde 902 işaret. Dokununca kamera oraya gider ve o bölüm anlatılır.
- **Üç anlatıcı:** kadın (Ahenk), erkek ve İngilizce. Yazılar Türkçe, İngilizce ya da ikisi birden.
- **Podcast modu:** Sıralı dinleme, 15 saniye ileri geri, hız, uyku zamanlayıcısı, kilit ekranı düğmeleri.
- **Gerçek fotoğraflar:** Wikimedia Commons'tan, fotoğrafçı adı ve lisansıyla. İnternet ister.
- İncele, Drone, Yürü; gündüz, gün batımı, gece; otomatik tur; ekran fotoğrafı ve video.

## GitHub Pages'te yayınlama

1. Bu klasörün **içindekileri** bir depoya yükle (`index.html` en üstte olmalı).
2. Depoda Settings > Pages bölümünde `main` dalını ve `/ (root)` klasörünü seç.
3. Birkaç dakika sonra site açılır.

GitHub'ın web sayfası tek seferde en çok 100 dosya alır. Klasörde yaklaşık 710 dosya olduğu için GitHub Desktop kullanmak daha kolaydır. Web'den yükleyeceksen `ses/k`, `ses/en`, `ses` ve `gorsel` klasörlerini parça parça yükle.

Tek bir yere bağlantı vermek için adresin sonuna adını ekle, örneğin `#galata-kulesi`.
İnternetsiz kullanmak için `index.html` dosyasına çift tıklamak yeterlidir.

## Klavye

| Tuş | İş |
| --- | --- |
| W A S D | Yürü ya da uç |
| Shift | Koş ya da hızlan |
| E / Q | Drone: yüksel / alçal |
| Oklar | Küreyi ya da sahneyi çevir |
| Q / E (haritada) | Haritanın yönünü değiştir |
| Esc | Haritaya dön |

## Dosyalar

- `js/harita.js`: Dünya küresi, il sınırları, iğneler
- `js/kit.js`, `js/sahneler/`: Yapı parçaları ve 115 sahne ("eskiden" görünümü kit.js içinde)
- `js/veri/dunya-yerler.js`: 35 ülkenin yerleri, Türkçe ve İngilizce metinleri. `dunya-sesler.js`, `dunya-noktalar.js`: ses zamanları ve bilgi noktaları. `js/sahneler/dunya-*.js`: 175 sahne
- `ses/ulke/`: ülke başına üç ses dosyası (k kadın, e erkek, en İngilizce)
- `js/karakter.js`, `js/veri/karakterler.js`: Karakter modeli ve sözleri
- `js/veri/metinler.js`, `ingilizce.js`, `sesler.js`: Türkçe ve İngilizce metin, cümle zamanları
- `js/rota.js`, `js/kazi.js`, `js/tapinak.js`, `js/kesfet.js`: Rotalar, oyunlar ve Keşfet paneli
- `js/veri/rotalar.js`, `sorular.js`, `kelimeler.js`: Rota metinleri, karakter soruları, kelime zamanları
- `js/veri/noktalar.js`: Bilgi noktaları, `fotolar.js`: fotoğraf aramaları ve çağlar
- `js/veri/dunya-veri.js`, `harita-veri.js`: Dünya ülkeleri ve Türkiye illeri
- `ses/`: erkek, `ses/k/`: kadın, `ses/en/`: İngilizce, `ses/kr/`: karakterler, `ses/rota/`: rotalar

## Bilinmesi gerekenler

- Modeller eğitim amaçlı, sadeleştirilmiş temsillerdir; ölçülü rölöve değildir. Bazı yerlerde yıkılmış bölümler canlandırılmıştır.
- Kelime takibinde okunan dilin zamanı ses kaydından hesaplanır. Öbür dildeki kelime, cümledeki ilerlemeye göre boyanır; iki dilin söz dizimi farklı olduğu için kelimesi kelimesine karşılığı olmayabilir.
- Karakterler, tarihî rotalar ve oyunlar şimdilik yalnızca Türkiye'dedir.
- Haritada birbirine çok yakın yerlerin iğneleri okunabilsin diye biraz ayrılmıştır.
- Anlatım yapay zekâ ile üretilmiş sentetik sestir. Tarih bilgilerini yayımlamadan önce Kültür Portalı gibi resmî kaynaklardan doğrula.

## Kaynaklar

- 3B motor: [three.js](https://threejs.org) (MIT)
- Kadın sesi: Ahenk Cep, Özgür Güler ([ahenk-turkish-tts](https://github.com/ozguradmin/ahenk-turkish-tts)), CC BY 4.0. Kayıtlar bu modelle üretilmiş sentetik sestir.
- Erkek sesi: [Piper](https://github.com/OHF-Voice/piper1-gpl), `tr_TR-fahrettin-medium` (veri kümesi CC0)
- İngilizce ses: Kokoro-82M, Apache 2.0
- Fotoğraflar: [Wikimedia Commons](https://commons.wikimedia.org), her karenin altında adı yazan fotoğrafçılar
- İl sınırları: [tr-geojson](https://github.com/cihadturhan/tr-geojson), dünya ülkeleri: Natural Earth (kamu malı)

## Video stüdyosu notları

- Dosyalar: `js/studyo/` (depo, kayıt, müzik, düzenleyici), `css/studyo.css`, `js/lib/medya.min.js`.
- Kayıtlar yalnızca cihazdaki tarayıcı deposunda (IndexedDB) durur, hiçbir yere gönderilmez.
- Uygulama GitHub Pages gibi bir siteden açılınca anlatım sesi kayda kendiliğinden girer. Klasörden çift tıklayarak açılınca tarayıcı ses dosyalarını okutmaz; bilgisayarda sekme sesini paylaşman istenir.
- Fon müzikleri uygulamanın içinde notalardan üretilir, dışarıdan alınmış kayıt değildir.
- Video birleştirme: [Mediabunny](https://mediabunny.dev) (MPL-2.0), GIF: gifenc (MIT).

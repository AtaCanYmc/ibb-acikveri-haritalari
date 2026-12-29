# Yol Haritası (Roadmap)

İstanbul Açık Veri Haritaları için planlanan geliştirmeler.

## Kısa Vadeli

- **Canlı ekran görüntüleri:** Canlı uygulamadan (`atacanymc.com.tr/ibb-acikveri-haritalari/`) açık/koyu ve mobil ekran görüntülerini `docs/images/screenshots/` altına eklemek.
- **39 ilçe nüfus verisi:** İlçe karşılaştırma aracına TÜİK İstanbul 39 ilçe nüfus tablosunu ekleyerek 100.000 kişi başına yoğunluk hesabını genişletmek.
- **`istanbul-open-data-js` tarayıcı güncellemesi:** `dist/version.js` içindeki `node:fs` bağımlılığı upstream'de kaldırıldığında `vite.config.ts` içindeki geçici shim eklentisini kaldırmak.

## Orta Vadeli

- **Opsiyonel CORS proxy (Cloudflare Worker):** `api.ibb.gov.tr` üzerindeki canlı servisleri (anlık İSPARK boş kapasitesi, Metro İstanbul istasyon/hatları, İETT canlı araç konumları, Hava Kalitesi AQI, TKM Trafik İndeksi) isteğe bağlı proxy ile haritaya bağlamak.
- **Yeni CKAN katmanları:** İBB Açık Veri Portalı'na eklenen yeni koordinatlı veri setlerini (parklar, spor tesisleri, kütüphaneler, müzeler vb.) düzenli olarak `mapRegistry.ts` kataloğuna dahil etmek.
- **Çoklu sayfalama (pagination):** 2.000+ kayıtlı veri setlerinde (Kültür Varlıkları Envanteri, Tüm Sağlık Kurumları) isteğe bağlı kademeli yükleme desteği.

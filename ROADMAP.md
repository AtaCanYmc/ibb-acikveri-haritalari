# Yol Haritası (Roadmap)

İstanbul Açık Veri Haritaları için planlanan geliştirmeler.

## Kısa Vadeli

- **39 ilçe nüfus verisi:** `districtComparison.ts` hâlâ İzmir ilçe nüfuslarını içeriyor, bu yüzden İstanbul ilçelerinde 100.000 kişi başına oran hesaplanamıyor. Tablo TÜİK İstanbul verisiyle değiştirilecek.
- **`Latitude` / `Longitude` desteğini SDK'ya taşımak:** Sağlık ve yurt veri setlerinin sütun adları `mapDataAdapter.ts` içinde ayrıca okunuyor. `extractCoordinates` bu adları desteklediğinde yedek kod kaldırılacak.
- **`istanbul-open-data-js` tarayıcı güncellemesi:** `dist/version.js` içindeki `node:fs` bağımlılığı 0.4.0 sürümünde de duruyor. Upstream'de kaldırıldığında `vite.config.ts` içindeki geçici shim eklentisini kaldırmak.

## Orta Vadeli

- **Opsiyonel CORS proxy (Cloudflare Worker):** `api.ibb.gov.tr` üzerindeki canlı servisleri (anlık İSPARK boş kapasitesi, Metro İstanbul istasyon/hatları, İETT canlı araç konumları, Hava Kalitesi AQI, TKM Trafik İndeksi) isteğe bağlı proxy ile haritaya bağlamak.
- **Yeni CKAN katmanları:** İBB Açık Veri Portalı'na eklenen yeni koordinatlı veri setlerini (parklar, spor tesisleri, kütüphaneler, müzeler vb.) düzenli olarak `mapRegistry.ts` kataloğuna dahil etmek.
- **Çoklu sayfalama (pagination):** 2.000+ kayıtlı veri setlerinde (Kültür Varlıkları Envanteri, Tüm Sağlık Kurumları) isteğe bağlı kademeli yükleme desteği.

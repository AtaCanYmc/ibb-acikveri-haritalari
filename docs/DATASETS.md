# Dataset Catalogue

The app ships **23 map layers** in **9 categories**, all defined in [`src/features/maps/config/mapRegistry.ts`](../src/features/maps/config/mapRegistry.ts) and loaded client-side from [data.ibb.gov.tr](https://data.ibb.gov.tr) via [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js).

**Rows** is what the portal holds for the layer's query. **Points** is what the map shows after invalid coordinates and duplicates are removed. Both were measured on 29 December 2026 and change when the portal updates its data.

| Category | Layer | `map` id | Rows | Points | Dataset |
| --- | --- | --- | ---: | ---: | --- |
| Ulaşım | İSPARK Otoparkları | `ispark-otoparklar` | 708 | 703 | [ispark-otopark-bilgileri](https://data.ibb.gov.tr/dataset/ispark-otopark-bilgileri) |
| Ulaşım | İstanbulkart Dolum Merkezleri | `istanbulkart-dolum` | 3,641 | 3,637 | [istanbulkart-dolum-merkezi-bilgileri](https://data.ibb.gov.tr/dataset/istanbulkart-dolum-merkezi-bilgileri) |
| Ulaşım | Akaryakıt İstasyonları | `akaryakit-istasyonlari` | 727 | 694 | [akaryakit-istasyonlari](https://data.ibb.gov.tr/dataset/akaryakit-istasyonlari) |
| Dijital Hizmetler | İBB WiFi Noktaları | `ibb-wifi` | 4,978 | 1,226 | [ibb-wi-fi-lokasyon](https://data.ibb.gov.tr/dataset/ibb-wi-fi-lokasyon) |
| Dijital Hizmetler | Tech Istanbul Merkezleri | `tech-istanbul` | 4 | 4 | [tech-istanbul-konumlari](https://data.ibb.gov.tr/dataset/tech-istanbul-konumlari) |
| Sağlık | Hastaneler | `hastaneler` | 528 | 528 | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Aile Sağlığı Merkezleri | `aile-sagligi-merkezleri` | 1,057 | 1,057 | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Veteriner Klinikleri | `veterinerlikler` | 791 | 791 | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Ağız ve Diş Sağlığı Merkezleri | `dis-sagligi-merkezleri` | 1,317 | 1,312 | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Tüm Sağlık Kurumları | `saglik-kurumlari` | 20,469 | 2,500 | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Afet | İtfaiye İstasyonları | `itfaiye-istasyonlari` | 106 | 106 | [itfaiye-istasyonlari-konum-bilgileri](https://data.ibb.gov.tr/dataset/itfaiye-istasyonlari-konum-bilgileri) |
| Afet | Cankurtaran & Plaj Noktaları | `cankurtaran-noktalari` | 51 | 51 | [cankurtaran-verisi](https://data.ibb.gov.tr/dataset/cankurtaran-verisi) |
| Yaşam | Halk Ekmek Büfeleri | `halk-ekmek-bufeleri` | 698 | 695 | [istanbul-halk-ekmek-bufe-konumlari-veri-seti](https://data.ibb.gov.tr/dataset/istanbul-halk-ekmek-bufe-konumlari-veri-seti) |
| Yaşam | Semt Pazarları (Balıkçılı) | `semt-pazarlari` | 385 | 384 | [istanbul-ili-semt-pazarlari](https://data.ibb.gov.tr/dataset/istanbul-ili-semt-pazarlari) |
| Yaşam | Semt Pazarları (Balıkçısız) | `semt-pazarlari-diger` | 73 | 72 | [istanbul-ili-balikci-bulunmayan-semt-pazarlari](https://data.ibb.gov.tr/dataset/istanbul-ili-balikci-bulunmayan-semt-pazarlari) |
| Belediye | İBB Hizmet Lokasyonları | `ibb-hizmet-noktalari` | 907 | 905 | [ibb-lokasyon-verileri](https://data.ibb.gov.tr/dataset/ibb-lokasyon-verileri) |
| Belediye | İBB Çözüm Merkezleri | `cozum-merkezleri` | 54 | 53 | [cozum-merkezi-konumlari](https://data.ibb.gov.tr/dataset/cozum-merkezi-konumlari) |
| Belediye | Atık Tesisleri | `atik-tesisleri` | 27 | 27 | [atik-tesisleri](https://data.ibb.gov.tr/dataset/atik-tesisleri) |
| Belediye | Katı Atık Aktarma İstasyonları | `kati-atik-aktarma` | 9 | 9 | [kati-atik-aktarma-istasyonlari-konumu](https://data.ibb.gov.tr/dataset/kati-atik-aktarma-istasyonlari-konumu) |
| Eğitim | Enstitü İstanbul İSMEK | `ismek-merkezleri` | 148 | 141 | [enstitu-istanbul-ismek-konumlari](https://data.ibb.gov.tr/dataset/enstitu-istanbul-ismek-konumlari) |
| Eğitim | İBB Öğrenci Yurtları | `ogrenci-yurtlari` | 16 | 16 | [ibb-yuksekogrenim-ogrenci-yurtlari-konumlari](https://data.ibb.gov.tr/dataset/ibb-yuksekogrenim-ogrenci-yurtlari-konumlari) |
| Kültür | İBB Şehir Tiyatroları | `sehir-tiyatrolari` | 9,216 | 10 | [sehir-tiyatrolari-veri-seti](https://data.ibb.gov.tr/dataset/sehir-tiyatrolari-veri-seti) |
| Tarih | Kültür Varlıkları Envanteri | `kultur-varliklari` | 35,897 | 1,995 | [istanbul-kultur-varliklari-envanteri](https://data.ibb.gov.tr/dataset/istanbul-kultur-varliklari-envanteri) |

## Reading the numbers

- **Tüm Sağlık Kurumları** and **Kültür Varlıkları Envanteri** request a limited number of rows (2,500 and 2,000) to keep the download and the local cache small. The rest of the dataset is not on the map.
- **İBB Şehir Tiyatroları** has one row per performance. The app reads the first 1,500 rows and merges them into 10 distinct venues.
- **İBB WiFi Noktaları** has `0, 0` coordinates for most rows, including ferries and other moving access points.
- **Hastaneler** keeps six exact values of `Alt Kategori`: private, state, city, teaching and research, university, and maternity and children's hospitals.

## Coordinate columns

The datasets do not share a coordinate format. [`mapDataAdapter.ts`](../src/features/maps/services/mapDataAdapter.ts) accepts these:

| Format | Example dataset | Read by |
| --- | --- | --- |
| `LATITUDE` / `LONGITUDE`, `latitude` / `longitude` | İSPARK, İBB WiFi | SDK `extractCoordinates` |
| `ENLEM` / `BOYLAM`, `Enlem` / `Boylam` | Halk Ekmek, Tech Istanbul | SDK `extractCoordinates` |
| `Latitude` / `Longitude` | Health institutions, dormitories | Adapter fallback |
| `"41.04882, 28.050901"` | Fire stations, street markets | Adapter `coordKeys` |
| `POINT (28.97 41.03)` | Waste facilities | Adapter `coordKeys` |

A point outside 40.5–41.8° N, 27.5–30.2° E is dropped.

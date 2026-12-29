# İstanbul Açık Veri Haritaları — Dataset Catalogue

The app ships **23 map layers** in **9 categories**, all defined in [`src/features/maps/config/mapRegistry.ts`](../src/features/maps/config/mapRegistry.ts) and loaded client-side from [data.ibb.gov.tr](https://data.ibb.gov.tr) via [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js).

| Category | Layer | `map` id | Dataset |
| --- | --- | --- | --- |
| Ulaşım | İSPARK Otoparkları | `ispark-otoparklar` | [ispark-otopark-bilgileri](https://data.ibb.gov.tr/dataset/ispark-otopark-bilgileri) |
| Ulaşım | İstanbulkart Dolum Merkezleri | `istanbulkart-dolum` | [istanbulkart-dolum-merkezi-bilgileri](https://data.ibb.gov.tr/dataset/istanbulkart-dolum-merkezi-bilgileri) |
| Ulaşım | Akaryakıt İstasyonları | `akaryakit-istasyonlari` | [akaryakit-istasyonlari](https://data.ibb.gov.tr/dataset/akaryakit-istasyonlari) |
| Dijital Hizmetler | İBB WiFi Noktaları | `ibb-wifi` | [ibb-wi-fi-lokasyon](https://data.ibb.gov.tr/dataset/ibb-wi-fi-lokasyon) |
| Dijital Hizmetler | Tech Istanbul Merkezleri | `tech-istanbul` | [tech-istanbul-konumlari](https://data.ibb.gov.tr/dataset/tech-istanbul-konumlari) |
| Sağlık | Hastaneler | `hastaneler` | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Aile Sağlığı Merkezleri | `aile-sagligi-merkezleri` | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Veteriner Klinikleri | `veterinerlikler` | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Ağız ve Diş Sağlığı Merkezleri | `dis-sagligi-merkezleri` | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Sağlık | Tüm Sağlık Kurumları | `saglik-kurumlari` | [istanbul-saglik-kurum-ve-kuruluslari-verisi](https://data.ibb.gov.tr/dataset/istanbul-saglik-kurum-ve-kuruluslari-verisi) |
| Afet | İtfaiye İstasyonları | `itfaiye-istasyonlari` | [itfaiye-istasyonlari-konum-bilgileri](https://data.ibb.gov.tr/dataset/itfaiye-istasyonlari-konum-bilgileri) |
| Afet | Cankurtaran & Plaj Noktaları | `cankurtaran-noktalari` | [cankurtaran-verisi](https://data.ibb.gov.tr/dataset/cankurtaran-verisi) |
| Yaşam | Halk Ekmek Büfeleri | `halk-ekmek-bufeleri` | [istanbul-halk-ekmek-bufe-konumlari-veri-seti](https://data.ibb.gov.tr/dataset/istanbul-halk-ekmek-bufe-konumlari-veri-seti) |
| Yaşam | Semt Pazarları (Balıkçılı) | `semt-pazarlari` | [istanbul-ili-semt-pazarlari](https://data.ibb.gov.tr/dataset/istanbul-ili-semt-pazarlari) |
| Yaşam | Semt Pazarları (Balıkçısız) | `semt-pazarlari-diger` | [istanbul-ili-balikci-bulunmayan-semt-pazarlari](https://data.ibb.gov.tr/dataset/istanbul-ili-balikci-bulunmayan-semt-pazarlari) |
| Belediye | İBB Hizmet Lokasyonları | `ibb-hizmet-noktalari` | [ibb-lokasyon-verileri](https://data.ibb.gov.tr/dataset/ibb-lokasyon-verileri) |
| Belediye | İBB Çözüm Merkezleri | `cozum-merkezleri` | [cozum-merkezi-konumlari](https://data.ibb.gov.tr/dataset/cozum-merkezi-konumlari) |
| Belediye | Atık Tesisleri | `atik-tesisleri` | [atik-tesisleri](https://data.ibb.gov.tr/dataset/atik-tesisleri) |
| Belediye | Katı Atık Aktarma İstasyonları | `kati-atik-aktarma` | [kati-atik-aktarma-istasyonlari-konumu](https://data.ibb.gov.tr/dataset/kati-atik-aktarma-istasyonlari-konumu) |
| Eğitim | Enstitü İstanbul İSMEK | `ismek-merkezleri` | [enstitu-istanbul-ismek-konumlari](https://data.ibb.gov.tr/dataset/enstitu-istanbul-ismek-konumlari) |
| Eğitim | İBB Öğrenci Yurtları | `ogrenci-yurtlari` | [ibb-yuksekogrenim-ogrenci-yurtlari-konumlari](https://data.ibb.gov.tr/dataset/ibb-yuksekogrenim-ogrenci-yurtlari-konumlari) |
| Kültür | İBB Şehir Tiyatroları | `sehir-tiyatrolari` | [sehir-tiyatrolari-veri-seti](https://data.ibb.gov.tr/dataset/sehir-tiyatrolari-veri-seti) |
| Tarih | Kültür Varlıkları Envanteri | `kultur-varliklari` | [istanbul-kultur-varliklari-envanteri](https://data.ibb.gov.tr/dataset/istanbul-kultur-varliklari-envanteri) |

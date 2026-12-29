# İstanbul Açık Veri Haritaları

İstanbul Büyükşehir Belediyesi Açık Veri Portalı (`data.ibb.gov.tr`) üzerindeki **23 coğrafi açık veri katmanını** tek bir interaktif harita arayüzünde sunan, istemci taraflı (static) açık kaynak web uygulaması.

Veri katmanı [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js) SDK'sı üzerinden CKAN v3 Datastore API'sine (tarayıcıda güvenli JSONP ile) bağlanır; ayrı bir sunucu gerektirmez ve doğrudan GitHub Pages üzerinde çalışır.

## Öne Çıkan Özellikler

- **23 doğrulanmış İBB katmanı, 9 kategori:** İSPARK otoparkları, İBB WiFi, itfaiye istasyonları, Halk Ekmek büfeleri, İstanbulkart dolum merkezleri, hastaneler, ASM'ler, veteriner klinikleri, semt pazarları, İSMEK, öğrenci yurtları, İBB Şehir Tiyatroları, Kültür Varlıkları Envanteri ve daha fazlası ([docs/DATASETS.md](docs/DATASETS.md)).
- **Çift harita motoru:** Leaflet + WebWorker tabanlı kümeleme (varsayılan) ve MapLibre GL vektör harita görünümü.
- **Akıllı filtreleme ve analiz:** Arama, ilçe/mahalle/etiket filtreleri, yakınımdakiler yarıçapı, ısı haritası, mesafe ölçümü, çoklu durak rota planlama, ilçe karşılaştırma ve GeoJSON dışa aktarım.
- **Çevrimdışı dayanıklılık & PWA:** `localStorage` tabanlı TTL önbellek, veri sağlığı izleme, acil durum çevrimdışı paketi ve Workbox service worker.
- **Kardeş projeler:**
  - [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js) — İBB Açık Veri TypeScript SDK, CLI ve MCP sunucusu
  - [`izbb-acikveri-haritalari`](https://github.com/AtaCanYmc/izbb-acikveri-haritalari) — İzmir Açık Veri Haritaları

## Hızlı Başlangıç

```bash
npm install
npm run dev
```

## Doğrulama ve Derleme

```bash
npm run type-check
npm run lint
npm test -- --run
npm run build
```

## Lisans

Apache-2.0 — İstanbul Büyükşehir Belediyesi ile resmi bağlantısı bulunmayan bağımsız açık kaynak projesidir. Veriler [İBB Açık Veri Portalı](https://data.ibb.gov.tr) üzerinden temin edilir.

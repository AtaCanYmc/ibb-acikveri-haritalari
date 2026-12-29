# Changelog

All notable changes to this project will be documented in this file.

## 0.1.0 (2026-12-29)

### Features

- Initial release of **İstanbul Açık Veri Haritaları** powered by [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js).
- 23 verified İstanbul Metropolitan Municipality (`data.ibb.gov.tr`) CKAN Datastore layers across 9 categories.
- Dual map engine architecture (Leaflet + WebWorker grid clustering and MapLibre GL vector view).
- Search, district/neighbourhood/badge filters, nearby radius, heatmap, distance measurement, route planner, district comparison, and GeoJSON/CSV/JSON/PNG/HTML export.
- Offline resilience with configurable TTL cache, emergency offline pack, and Workbox PWA support.
- Custom İstanbul Galata Tower & Bosphorus Bridge SVG logo, favicon set, sitemap, and `llms.txt` catalogue.

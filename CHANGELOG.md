# Changelog

All notable changes to this project will be documented in this file.

## [0.3.0](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/compare/ibb-acikveri-haritalari-v0.2.0...ibb-acikveri-haritalari-v0.3.0) (2026-12-29)


### Features

* rebuild site and docs, restore six empty layers, upgrade SDK to 0.4.0 ([efa8b97](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/efa8b9706cb0d63368f26ccafd5888ab6215a326))
* **site:** rebuild the home page around a dot map of real coordinates ([682f1d6](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/682f1d6454a583e91aaeebeba7a6cb67c2ee4963))


### Bug Fixes

* **data:** upgrade istanbul-open-data-js to 0.4.0 and restore six empty layers ([e0a7628](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/e0a7628ff0573812d92fb0d40a98016e05c3ba3d))
* **maps:** stop the Leaflet zoom timeout from reading a removed map ([cee8979](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/cee897914bdac85006aa360c3b08f846cee3d167))


### Documentation

* rebuild README and documentation ([64c5756](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/64c5756119707dac18917f7b18f1b0cfe297355b))
* redraw the architecture diagrams to match the code ([a9fc70b](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/a9fc70b19a3dde4ab32639a40daa47a4470e36f5))
* redraw the architecture diagrams to match the code ([0047717](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/004771753a0e18d87e62e1951a38a9727af6b19c))

## [0.2.0](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/compare/ibb-acikveri-haritalari-v0.1.0...ibb-acikveri-haritalari-v0.2.0) (2026-12-29)


### Features

* **brand:** replace tower with Bosphorus Bridge in logo and favicons ([b60ea0b](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/b60ea0be0af03b4f5b25b14c5c578ef9f2b5ea00))
* initialize Istanbul open data maps with 23 IBB CKAN layers ([140e4e1](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/140e4e159fe30548a1e4a3ed93d33fe9f589e67d))
* **seo:** upgrade Istanbul logo, favicons, sitemap, llms.txt, and humans.txt ([eb8480b](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/eb8480b6bedbd5e4197c3063ed3b5bb518ad38ac))


### Bug Fixes

* configure Vite base path for GitHub Pages subpath deployment ([aeef192](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/aeef192e72ddd6477c3a04fae01f6c3b73a358e7))


### Documentation

* clean up remaining Izmir references across docs, diagrams, and roadmap ([52f2b84](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/52f2b84a1e9e052a999a78f691b2a1f0beb86647))
* upgrade README, README.en, and architecture docs for Istanbul ([78458dc](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/commit/78458dc4a211deb15e3bc285007683f7cb09dbff))

## 0.1.0 (2026-12-29)

### Features

- Initial release of **İstanbul Açık Veri Haritaları** powered by [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js).
- 23 verified İstanbul Metropolitan Municipality (`data.ibb.gov.tr`) CKAN Datastore layers across 9 categories.
- Dual map engine architecture (Leaflet + WebWorker grid clustering and MapLibre GL vector view).
- Search, district/neighbourhood/badge filters, nearby radius, heatmap, distance measurement, route planner, district comparison, and GeoJSON/CSV/JSON/PNG/HTML export.
- Offline resilience with configurable TTL cache, emergency offline pack, and Workbox PWA support.
- Custom İstanbul Galata Tower & Bosphorus Bridge SVG logo, favicon set, sitemap, and `llms.txt` catalogue.

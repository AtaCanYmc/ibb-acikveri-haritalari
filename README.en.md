<div align="center">

<a href="https://atacanymc.com.tr/ibb-acikveri-haritalari/">
  <img src="docs/images/logo.svg" alt="İstanbul Open Data Maps logo" width="96" height="96" />
</a>

# İstanbul Open Data Maps

**Explore İstanbul Metropolitan Municipality open data on 23 interactive map layers.**<br />
İSPARK car parks, İBB Wi-Fi points, fire stations, Halk Ekmek kiosks, health facilities, street markets, cultural heritage and more in one fast, accessible, offline-capable web app.

[**Live app**](https://atacanymc.com.tr/ibb-acikveri-haritalari/) ·
[Dataset catalogue](docs/DATASETS.md) ·
[Architecture](docs/ARCHITECTURE.md) ·
[Türkçe](README.md)

[![Code Quality](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml)
[![Deploy](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/AtaCanYmc/ibb-acikveri-haritalari)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/releases)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache_2.0-blue.svg)](LICENSE.md)
[![Data: İBB Open Data](https://img.shields.io/badge/data-data.ibb.gov.tr-lightgrey.svg)](https://data.ibb.gov.tr)
[![PWA](https://img.shields.io/badge/PWA-offline_ready-5a0fc8.svg)](https://web.dev/progressive-web-apps/)

</div>

> The app interface is in Turkish. This page is an English overview; the Turkish [README](README.md) is the primary document.

---

## Highlights

| Feature | Details |
| --- | --- |
| 🗺️ **23 layers, 9 categories** | Verified İBB CKAN Datastore datasets from transport to cultural heritage, managed from one registry file ([`mapRegistry.ts`](src/features/maps/config/mapRegistry.ts)). |
| ⚡ **Fast switching** | `Ctrl/Cmd + K` search across every map, recently viewed maps and keyboard list navigation. |
| 🔗 **Shareable views** | Map, camera (`lat`, `lng`, `z`) and filters live in the URL, so every screen is a link. |
| 📶 **Offline resilience** | Local dataset cache, Workbox runtime caching, an emergency offline pack and an installable PWA. |
| 🧭 **Spatial analysis** | Nearby services (1–25 km), heatmap, distance measurement, district comparison and a multi-stop route planner. |
| ♿ **Accessible design** | Light, dark and high-contrast themes, keyboard focus, `aria-live` announcements and `prefers-reduced-motion` support. |

## Coverage

| Category | Layers | Examples |
| --- | ---: | --- |
| Health (Sağlık) | 5 | Hospitals, family health centres, veterinary clinics, dental centres, all health institutions |
| Municipality (Belediye) | 4 | İBB service locations, İBB Solution Centres, waste facilities, solid waste transfer stations |
| Transport (Ulaşım) | 3 | İSPARK car parks, İstanbulkart top-up centres, fuel stations |
| City life (Yaşam) | 3 | Halk Ekmek kiosks, street markets |
| Emergency (Afet) | 2 | Fire stations, lifeguard beach stations |
| Digital services (Dijital Hizmetler) | 2 | İBB free Wi-Fi points, Tech Istanbul hubs |
| Education (Eğitim) | 2 | Enstitü İstanbul İSMEK centres, İBB student dormitories |
| Culture (Kültür) | 1 | İBB City Theatre venues |
| History (Tarih) | 1 | İstanbul Cultural Heritage Inventory |

Every layer has a direct link: `https://atacanymc.com.tr/ibb-acikveri-haritalari/?map=<id>`. Full list with ids and sources: [docs/DATASETS.md](docs/DATASETS.md).

## Features

- **Map:** category-coloured markers with type glyphs, a single selected style, legend, `leaflet.markercluster` plus WebWorker grid clustering above 2,000 points, fit-to-data on load, and loading, error and empty states on the map.
- **Two engines:** Leaflet (raster) by default and a lazy-loaded MapLibre GL vector view, both behind one `MapEngine` contract, switchable from the Layers popover.
- **Details:** a feature card with address, directions, transit, copyable coordinates, source and last sync; a three-snap draggable bottom sheet on mobile.
- **Search and filters:** `Ctrl/Cmd + K` switcher, district, neighbourhood, badge, text, "nearby" radius and "sync with map view" filters, all reflected in the URL.
- **Analysis:** nearby services sorted by distance, heatmap, district density, distance measurement, district comparison and a multi-stop route planner with Google Maps export.
- **Platform hub:** data health panel, offline tools, nearby İSPARK and İstanbulkart lookup, and CKAN catalogue search of `data.ibb.gov.tr`.
- **Data reliability:** Zod validation, numeric / WKT `POINT` / comma-string coordinate parsing, removal of `(0, 0)` and out-of-bounds coordinates, deduplication, timeout and retry, live / cached / offline indicator.
- **Export:** PNG, GeoJSON, CSV, JSON and a single-file offline HTML map.
- **PWA:** installable, `NetworkFirst` API caching, tile caching, online/offline status, update prompt, configurable cache TTL (1 / 6 / 24 h).

## Architecture

A static, client-only React app: the data layer queries the İBB CKAN v3 Datastore through [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js) (via browser-safe JSONP), validates and normalises the payload, and the presentation layer renders it with Leaflet or MapLibre GL.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/system-architecture-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/images/system-architecture.svg" />
  <img src="docs/images/system-architecture.svg" alt="System architecture with data, domain and presentation layers" width="100%" />
</picture>

Layers, data flow, URL state, caching and the directory map: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

**Stack:** React 19, TypeScript 5.9, Vite 7, Leaflet 1.9, React-Leaflet 5, MapLibre GL, `istanbul-open-data-js` 0.2, Zod 4, Tailwind CSS v4, `vite-plugin-pwa`, Vitest, Testing Library, Playwright, Lighthouse CI.

## Getting started

Requires Node.js 22 and npm 10+.

```bash
git clone https://github.com/AtaCanYmc/ibb-acikveri-haritalari.git
cd ibb-acikveri-haritalari
npm install
cp .env.example .env   # optional
npm run dev            # http://localhost:5173
```

No API key is needed. Raster tiles default to OpenStreetMap; set `VITE_CARTO_API_KEY` to use CARTO Voyager and Dark Matter instead. The vector view uses OpenFreeMap styles.

| Command | Purpose |
| --- | --- |
| `npm run build` | Type check and production build |
| `npm run lint` / `npm run type-check` | ESLint / TypeScript |
| `npm test -- --run` | Vitest unit and component tests |
| `npm run test:coverage -- --run` | Tests with V8 coverage |
| `npm run test:e2e` | Playwright E2E (run `npm run build` first) |
| `make verify` | Full local CI: lint, types, coverage, audit, build, E2E |

## Data and licence

- Map data comes from the [İstanbul Metropolitan Municipality Open Data Portal](https://data.ibb.gov.tr). Credit the portal when you reuse the data.
- Basemaps: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [CARTO](https://carto.com/attributions), [OpenFreeMap](https://openfreemap.org).
- Source code: **[Apache License 2.0](LICENSE.md)**. Inter font: SIL OFL 1.1.

> This is an independent open source project, not an official application of İstanbul Metropolitan Municipality.

## Sibling projects

- [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js) — İBB Open Data TypeScript SDK, CLI and MCP server
- [`izbb-acikveri-haritalari`](https://github.com/AtaCanYmc/izbb-acikveri-haritalari) — İzmir Open Data Maps (42 layers)
- [`izmir-open-data-js`](https://github.com/AtaCanYmc/izmir-open-data-js) — İzmir Open Data TypeScript SDK

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) (setup, branch and commit rules, adding a map layer), [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), [ROADMAP.md](ROADMAP.md) and [SECURITY.md](SECURITY.md). Bugs and ideas: [open an issue](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/issues/new/choose).

<div align="center">

<a href="https://atacanymc.com.tr/ibb-acikveri-haritalari/">
  <img src="docs/images/logo.svg" alt="İstanbul Open Data Maps logo" width="88" height="88" />
</a>

# İstanbul Open Data Maps

An open source web app that searches, filters and maps 23 location layers from the İstanbul Metropolitan Municipality (İBB) Open Data Portal.

[**Open the app**](https://atacanymc.com.tr/ibb-acikveri-haritalari/) ·
[Dataset catalogue](docs/DATASETS.md) ·
[Architecture](docs/ARCHITECTURE.md) ·
[Türkçe](README.md)

[![Code Quality](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml)
[![Deploy](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/AtaCanYmc/ibb-acikveri-haritalari?label=release)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/releases)
[![License: Apache 2.0](https://img.shields.io/badge/license-Apache_2.0-blue.svg)](LICENSE.md)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshots/home-dark.png" />
  <img src="docs/images/screenshots/home-light.png" alt="Home page: a dot map of İstanbul made of dataset coordinates, next to the layer search" width="100%" />
</picture>

<table>
  <tr>
    <td width="76%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshots/map-dark.png" />
        <img src="docs/images/screenshots/map-light.png" alt="Map screen: record list and filters on the left, clustered points on the right" />
      </picture>
    </td>
    <td width="24%"><img src="docs/images/screenshots/map-mobile.png" alt="Fire station map on a phone" /></td>
  </tr>
</table>

The home page map has no coastline. The Bosphorus, the lakes and the Princes' Islands appear only from the coordinates in the datasets.

The app interface is in Turkish.

## Contents

- [What it does](#what-it-does)
- [Layers](#layers)
- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [Known limits](#known-limits)
- [Development](#development)
- [Data source and licence](#data-source-and-licence)
- [Related projects](#related-projects)

## What it does

- **Search and filters.** Switch layers with `Ctrl/Cmd + K`. Narrow records by district, neighbourhood, type, text, map area or a 1–25 km radius.
- **Shareable views.** The layer, camera and filters live in the URL. Example: [`?map=hastaneler&q=kadıköy`](https://atacanymc.com.tr/ibb-acikveri-haritalari/?map=hastaneler&q=kad%C4%B1k%C3%B6y).
- **Analysis.** Heatmap, distance measurement, distribution by district and a multi-stop route that exports to Google Maps.
- **Offline use.** Opened layers are stored in the browser. When the network fails, the last saved data is shown and labelled as such. The app installs as a PWA.
- **Export.** GeoJSON, CSV, JSON, PNG and a single-file HTML map.
- **Two map engines.** Leaflet by default, and a MapLibre GL vector view that loads on demand.
- **Accessibility.** Keyboard navigation, light, dark and high-contrast themes, reduced-motion support.

## Layers

| Category | Layers | Contents |
| --- | ---: | --- |
| Health (Sağlık) | 5 | Hospitals, family health centres, vets, dental centres, all health institutions |
| Municipality (Belediye) | 4 | Service locations, solution centres, waste facilities, waste transfer stations |
| Transport (Ulaşım) | 3 | İSPARK car parks, İstanbulkart top-up centres, fuel stations |
| City life (Yaşam) | 3 | Halk Ekmek bread kiosks, street markets with and without fishmongers |
| Emergency (Afet) | 2 | Fire stations, lifeguard posts |
| Digital services (Dijital Hizmetler) | 2 | İBB WiFi points, Tech Istanbul centres |
| Education (Eğitim) | 2 | İSMEK course centres, İBB student dormitories |
| Culture (Kültür) | 1 | City Theatre venues |
| History (Tarih) | 1 | Cultural heritage inventory |

Layer ids, record counts and portal links: [docs/DATASETS.md](docs/DATASETS.md).

## Quick start

Requires Node.js 22.12 or later. No API key is needed.

```bash
git clone https://github.com/AtaCanYmc/ibb-acikveri-haritalari.git
cd ibb-acikveri-haritalari
npm install
npm run dev
```

The app opens at `http://localhost:5173/ibb-acikveri-haritalari/`.

| Variable | Required | Effect |
| --- | --- | --- |
| `VITE_CARTO_API_KEY` | No | When set, the raster view uses [CARTO](https://carto.com/basemaps/) tiles instead of OpenStreetMap. See [`.env.example`](.env.example) |

## How it works

There is no backend. The browser queries the portal's CKAN Datastore over JSONP with [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js) 0.4. Responses are validated with Zod, coordinates are parsed, and invalid or duplicate records are dropped. The result is cached locally and drawn on the map.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/system-architecture-dark.svg" />
  <img src="docs/images/system-architecture.svg" alt="System architecture with data, domain and presentation layers" width="100%" />
</picture>

| Area | Tools |
| --- | --- |
| Core | React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4 |
| Maps | Leaflet 1.9, React-Leaflet 5, MapLibre GL 6 |
| Data | `istanbul-open-data-js` 0.4, Zod 4 |
| Tests | Vitest, Testing Library, Playwright, Lighthouse CI |

Data flow, URL parameters, caching and directory map: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Known limits

- **No live occupancy.** The İSPARK layer shows car park locations and capacity, not free spaces.
- **Two layers load partially.** "Tüm Sağlık Kurumları" loads 2,500 of 20,469 records and "Kültür Varlıkları Envanteri" loads 2,000 of 35,897.
- **Records without coordinates are not drawn.** Most of the 4,978 rows in the İBB WiFi dataset have `0, 0` coordinates, so the map shows 1,226 points.
- **No per-capita rates yet.** District comparison shows record counts. İstanbul district populations are on the [roadmap](ROADMAP.md).

Counts were measured against the portal on 29 December 2026.

## Development

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Type check and production build |
| `npm run lint` | ESLint |
| `npm test -- --run` | Unit and component tests |
| `npm run test:e2e` | Playwright tests (run `npm run build` first) |
| `npm run generate:city-dots` | Regenerates the home page dot map from the portal |
| `make verify` | The lint, type, test, audit, build and E2E steps from CI |

Every change on `main` is [deployed to GitHub Pages](.github/workflows/deploy.yml). release-please produces the releases and [CHANGELOG.md](CHANGELOG.md).

Contribution rules and the steps for adding a layer are in [CONTRIBUTING.md](CONTRIBUTING.md). See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for interface rules and [SECURITY.md](SECURITY.md) for vulnerability reports.

## Data source and licence

- Data comes from the [İBB Open Data Portal](https://data.ibb.gov.tr) under the [İBB Open Data Licence](https://data.ibb.gov.tr/license).
- Basemaps: [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, [CARTO](https://carto.com/attributions) and [OpenFreeMap](https://openfreemap.org).
- Source code is licensed under [Apache 2.0](LICENSE.md). The Inter font uses SIL OFL 1.1.

This is an independent project, not an official application of İstanbul Metropolitan Municipality.

## Related projects

- [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js): the TypeScript SDK, CLI and MCP server used by this app.
- [`izbb-acikveri-haritalari`](https://github.com/AtaCanYmc/izbb-acikveri-haritalari): the same app for İzmir.
- [`izmir-open-data-js`](https://github.com/AtaCanYmc/izmir-open-data-js): the İzmir open data SDK.

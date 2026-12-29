<div align="center">

<a href="https://atacanymc.com.tr/ibb-acikveri-haritalari/">
  <img src="docs/images/logo.svg" alt="İstanbul Açık Veri Haritaları logosu" width="96" height="96" />
</a>

# İstanbul Açık Veri Haritaları

**İstanbul Büyükşehir Belediyesi'nin açık verilerini 23 etkileşimli harita katmanında keşfedin.**<br />
İSPARK otoparkları, İBB WiFi noktaları, itfaiye istasyonları, Halk Ekmek büfeleri, sağlık kurumları, semt pazarları, kültür varlıkları ve daha fazlası tek bir hızlı, erişilebilir ve çevrimdışı çalışabilen web uygulamasında.

[**Canlı uygulama**](https://atacanymc.com.tr/ibb-acikveri-haritalari/) ·
[Veri kataloğu](docs/DATASETS.md) ·
[Mimari](docs/ARCHITECTURE.md) ·
[English](README.en.md)

[![Code Quality](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml)
[![Deploy](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml)
[![Release](https://img.shields.io/github/v/release/AtaCanYmc/ibb-acikveri-haritalari?label=s%C3%BCr%C3%BCm)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/releases)
[![License: Apache 2.0](https://img.shields.io/badge/lisans-Apache_2.0-blue.svg)](LICENSE.md)
[![Data: İBB Açık Veri](https://img.shields.io/badge/veri-data.ibb.gov.tr-lightgrey.svg)](https://data.ibb.gov.tr)
[![PWA](https://img.shields.io/badge/PWA-%C3%A7evrimd%C4%B1%C5%9F%C4%B1-5a0fc8.svg)](https://web.dev/progressive-web-apps/)

</div>

---

## İçindekiler

- [Öne çıkanlar](#öne-çıkanlar)
- [Harita kapsamı](#harita-kapsamı)
- [Özellikler](#özellikler)
- [Mimari](#mimari)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Komutlar](#komutlar)
- [Ortam değişkenleri](#ortam-değişkenleri)
- [Kalite ve CI/CD](#kalite-ve-cicd)
- [Veri kaynağı ve lisans](#veri-kaynağı-ve-lisans)
- [Kardeş projeler](#kardeş-projeler)
- [Katkıda bulunma](#katkıda-bulunma)

## Öne çıkanlar

| Özellik | Açıklama |
| --- | --- |
| 🗺️ **23 katman, 9 kategori** | Ulaşımdan sağlığa, semt pazarlarından kültür varlıklarına kadar doğrulanmış İBB CKAN Datastore katmanları tek bir kayıt dosyasından ([`mapRegistry.ts`](src/features/maps/config/mapRegistry.ts)) yönetilir. |
| ⚡ **Hızlı geçiş** | `Ctrl/Cmd + K` ile tüm haritalarda arama, son görüntülenen haritalar ve klavyeyle liste gezinme. |
| 🔗 **Paylaşılabilir görünüm** | Harita, kamera (`lat`, `lng`, `z`) ve filtreler URL'de tutulur; her ekran bağlantıyla paylaşılabilir. |
| 📶 **Çevrimdışı dayanıklılık** | Yerel veri önbelleği, Workbox önbellekleme, acil durum çevrimdışı paketi ve kurulabilir PWA. |
| 🧭 **Coğrafi analiz** | Yakınımdaki hizmetler (1–25 km), ısı haritası, mesafe ölçümü, ilçe karşılaştırma ve çok duraklı rota planlayıcı. |
| ♿ **Erişilebilir tasarım** | Açık, koyu ve yüksek kontrast temalar, klavye odağı, `aria-live` duyuruları ve `prefers-reduced-motion` desteği. |

## Harita kapsamı

Uygulama **23 katmanı 9 kategoride** sunar. Katman kimlikleri ve `data.ibb.gov.tr` kaynak bağlantılarıyla tam liste: [docs/DATASETS.md](docs/DATASETS.md).

| Kategori | Katman | Örnekler |
| --- | ---: | --- |
| Sağlık | 5 | Hastaneler, aile sağlığı merkezleri, veteriner klinikleri, ağız ve diş sağlığı merkezleri, tüm sağlık kurumları |
| Belediye | 4 | İBB hizmet lokasyonları, İBB Çözüm Merkezleri, atık tesisleri, katı atık aktarma istasyonları |
| Ulaşım | 3 | İSPARK otoparkları, İstanbulkart dolum merkezleri, akaryakıt istasyonları |
| Yaşam | 3 | Halk Ekmek büfeleri, semt pazarları (balıkçılı ve balıkçısız) |
| Afet | 2 | İtfaiye istasyonları, cankurtaran ve plaj noktaları |
| Dijital Hizmetler | 2 | İBB WiFi noktaları, Tech Istanbul merkezleri |
| Eğitim | 2 | Enstitü İstanbul İSMEK merkezleri, İBB yükseköğrenim öğrenci yurtları |
| Kültür | 1 | İBB Şehir Tiyatroları sahneleri |
| Tarih | 1 | İstanbul Kültür Varlıkları Envanteri |

Her katman doğrudan açılabilir: `https://atacanymc.com.tr/ibb-acikveri-haritalari/?map=<id>` (örnek: `?map=ispark-otoparklar`, `?map=ibb-wifi`, `?map=itfaiye-istasyonlari`).

## Özellikler

<details open>
<summary><strong>Harita deneyimi</strong></summary>

- Kategori renginde, tür simgeli işaretçiler; seçili nokta için tek bir vurgu stili ve harita göstergesi (legend).
- `leaflet.markercluster` ile kümeleme; 2.000 noktanın üzerinde WebWorker tabanlı ızgara kümeleme.
- Sağ kenarda tek kontrol grubu: yakınlaştır/uzaklaştır, veriye sığdır, konumuma git. Harita ilk yüklemede verinin kapsamına sığdırılır.
- **Katmanlar** menüsü: Raster (Leaflet) ve Vektör (MapLibre GL) motoru, ısı haritası ve yakınımdaki yarıçap halkası.
- Seçili nokta için detay kartı (adres, yol tarifi, toplu taşıma, koordinat kopyalama, kaynak ve son eşitleme); mobilde üç kademeli, sürüklenebilir alt sayfa.
- Haritada yükleniyor, hata (tekrar dene + kaynak bağlantısı) ve boş sonuç durumları.

</details>

<details>
<summary><strong>Arama, filtre ve paylaşım</strong></summary>

- `Ctrl/Cmd + K` harita değiştirici, son görüntülenen haritalar ve listede `↑ ↓` / `Enter` ile gezinme.
- İlçe, mahalle, rozet, metin araması, "yakınımda" (1–25 km) ve "harita alanıyla eşitle" filtreleri.
- Tüm durum URL'de: `map`, `lat`, `lng`, `z`, `q`, `district`, `neighborhood`, `badge`, `nearby`, `radius`, `sync`, `heat`. Ayrıntı: [docs/ARCHITECTURE.md#url-state](docs/ARCHITECTURE.md#url-state).

</details>

<details>
<summary><strong>Analiz araçları</strong></summary>

- Mesafe sıralı yakınımdaki hizmetler, Canvas/GL ısı haritası, ilçe bazlı yoğunluk dağılımı ve iki nokta arası mesafe ölçümü.
- **İlçe karşılaştırma:** İlçe bazlı dağılım ve yoğunluk sıralaması.
- **Rota planlayıcı:** Çok duraklı rota, en yakın komşu sıralaması ve Google Maps'e aktarım.
- **Platform merkezi:** Veri sağlığı paneli, çevrimdışı araçlar ve konuma yakın İSPARK / İstanbulkart noktaları.
- **CKAN keşfi:** İBB Açık Veri Portalı (`data.ibb.gov.tr`) kataloğunda uygulama içinden arama.

</details>

<details>
<summary><strong>Veri güvenilirliği ve dışa aktarım</strong></summary>

- Zod ile çalışma zamanı doğrulaması; sayısal `lat/lng`, WKT `POINT (lng lat)` ve `"lat, lng"` string koordinat ayrıştırması; `(0, 0)` ve İstanbul dışı hatalı koordinat temizliği; mükerrer kayıt ayıklama, zaman aşımı ve yeniden deneme.
- Her haritada canlı / önbellek / çevrimdışı göstergesi, son eşitleme zamanı, manuel yenileme ve veri seti bazında portal kaynağı.
- Veri seti bilgisi penceresi: yüklenen, gösterilen ve elenen kayıt sayıları, geçerli kayıt oranı ve durum.
- Dışa aktarım: PNG, GeoJSON, CSV, JSON ve tek dosyalık çevrimdışı HTML harita.

</details>

<details>
<summary><strong>Performans, PWA ve erişilebilirlik</strong></summary>

- Harita, vektör motoru ve diyaloglar `React.lazy` ile isteğe bağlı yüklenir; mobil için hafifletilmiş render ön ayarı.
- `vite-plugin-pwa`: kurulabilir uygulama, `NetworkFirst` API önbelleği, harita karosu önbelleği, çevrimiçi/çevrimdışı durumu ve güncelleme bildirimi.
- Ayarlanabilir veri önbelleği süresi (1 / 6 / 24 saat) ve kalıcı acil durum çevrimdışı paketi (itfaiye + cankurtaran).
- Tailwind CSS v4 `@theme` üzerinde anlamsal token'lar, yerel barındırılan Inter yazı tipi, WCAG odaklı kontrast ve odak yönetimi. Ayrıntı: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).

</details>

## Mimari

Uygulama kendi sunucusu olmayan, tamamen istemci tarafında çalışan bir React uygulamasıdır. Veri katmanı İBB Açık Veri Portalı'nın CKAN v3 Datastore uçlarını [`istanbul-open-data-js`](https://www.npmjs.com/package/istanbul-open-data-js) SDK'sı ile (tarayıcıda güvenli JSONP üzerinden) çağırır, yanıtı doğrular ve normalize eder; iş katmanı filtre ve coğrafi hesapları yapar; sunum katmanı ortak bir `MapEngine` sözleşmesi üzerinden Leaflet veya MapLibre GL ile çizer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/system-architecture-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="docs/images/system-architecture.svg" />
  <img src="docs/images/system-architecture.svg" alt="Veri, iş ve sunum katmanlarından oluşan sistem mimarisi" width="100%" />
</picture>

Katmanlar, veri akışı, URL durumu, önbellek stratejisi ve dizin yapısı: **[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)**.

### Teknoloji yığını

| Alan | Araçlar |
| --- | --- |
| Çekirdek | React 19, TypeScript 5.9, Vite 7 |
| Harita | Leaflet 1.9, React-Leaflet 5, Leaflet.markercluster, MapLibre GL (vektör görünüm) |
| Veri | `istanbul-open-data-js` 0.2, Zod 4 |
| Arayüz | Tailwind CSS v4, Lucide, Inter (yerel), react-hot-toast |
| PWA | `vite-plugin-pwa` (Workbox) |
| Test | Vitest, Testing Library, Playwright, Lighthouse CI, ESLint 9 |

## Hızlı başlangıç

**Gereksinimler:** Node.js 22 ve npm 10+.

```bash
git clone https://github.com/AtaCanYmc/ibb-acikveri-haritalari.git
cd ibb-acikveri-haritalari
npm install
cp .env.example .env   # isteğe bağlı, aşağıya bakın
npm run dev
```

Uygulama `http://localhost:5173` adresinde açılır. API anahtarı gerekmez.

## Komutlar

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Tip kontrolü ve üretim derlemesi (`dist/`) |
| `npm run preview` | Üretim derlemesini yerelde önizleme |
| `npm run lint` | ESLint |
| `npm run type-check` | TypeScript tip kontrolü |
| `npm test -- --run` | Vitest birim ve bileşen testleri |
| `npm run test:coverage -- --run` | Testler ve V8 kapsam raporu |
| `npm run test:e2e` | Playwright E2E (önce `npm run build`) |
| `make verify` | Yerel CI: lint, tip, kapsam, audit, build ve E2E |

`make help` tüm hedefleri listeler.

## Ortam değişkenleri

Varsayılan olarak anahtarsız **OpenStreetMap** karoları kullanılır. Vektör görünüm OpenFreeMap stillerini kullanır ve anahtar gerektirmez.

| Değişken | Zorunlu | Açıklama |
| --- | --- | --- |
| `VITE_CARTO_API_KEY` | Hayır | [CARTO Basemaps](https://carto.com/basemaps/) anahtarı. Tanımlanırsa raster görünümde CARTO Voyager (açık) ve Dark Matter (koyu) karoları kullanılır. |

## Kalite ve CI/CD

| İş akışı | Ne yapar |
| --- | --- |
| [`quality.yml`](.github/workflows/quality.yml) | Her push ve PR'da ESLint, tip kontrolü, `npm audit`, Vitest kapsamı, üretim derlemesi, Playwright E2E ve Lighthouse |
| [`deploy.yml`](.github/workflows/deploy.yml) | `main` dalını derleyip GitHub Pages'e yayınlar (`atacanymc.com.tr/ibb-acikveri-haritalari/`) |
| [`release-please.yml`](.github/workflows/release-please.yml) | Conventional Commits'ten sürüm, `CHANGELOG.md` ve GitHub Release üretir |
| [`owner-auto-merge.yml`](.github/workflows/owner-auto-merge.yml) | Depo sahibinin taslak olmayan PR'ları için otomatik birleştirmeyi (squash) açar; kontroller geçince birleşir |
| [`dependabot-auto-merge.yml`](.github/workflows/dependabot-auto-merge.yml) | Dependabot'un minor ve patch güncellemelerini onaylar ve otomatik birleştirmeye alır |

## Veri kaynağı ve lisans

- Harita verileri [İstanbul Büyükşehir Belediyesi Açık Veri Portalı](https://data.ibb.gov.tr)'ndan alınır ve İBB Açık Veri Lisansı kapsamındadır. Her haritada veri setinin portal bağlantısı ve kaynak atfı gösterilir.
- Portal sunucularına gereksiz yük bindirmemek için istemci varsayılan olarak 6 saatlik yerel önbellek ve Workbox önbelleklemesi kullanır.
- Altlık haritalar: © [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcıları, [CARTO](https://carto.com/attributions) ve [OpenFreeMap](https://openfreemap.org).
- Kaynak kod **[Apache License 2.0](LICENSE.md)** ile lisanslanmıştır. Inter yazı tipi SIL OFL 1.1 lisanslıdır.

> Bu proje bağımsız bir açık kaynak çalışmadır; İstanbul Büyükşehir Belediyesi'nin resmi uygulaması değildir.

## Kardeş projeler

- [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js) — İBB Açık Veri TypeScript SDK, CLI ve MCP sunucusu
- [`izbb-acikveri-haritalari`](https://github.com/AtaCanYmc/izbb-acikveri-haritalari) — İzmir Açık Veri Haritaları (42 katman)
- [`izmir-open-data-js`](https://github.com/AtaCanYmc/izmir-open-data-js) — İzmir Açık Veri TypeScript SDK

## Katkıda bulunma

Katkılar memnuniyetle karşılanır. Başlamadan önce:

- [CONTRIBUTING.md](CONTRIBUTING.md): kurulum, dal ve commit kuralları, yeni katman ekleme adımları.
- [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md): arayüz token'ları ve bileşenler.
- [ROADMAP.md](ROADMAP.md): planlanan işler.
- [SECURITY.md](SECURITY.md): güvenlik açıklarını gizli bildirme süreci.

Hata ve öneri için [issue açın](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/issues/new/choose).

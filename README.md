<div align="center">

<a href="https://atacanymc.com.tr/ibb-acikveri-haritalari/">
  <img src="docs/images/logo.svg" alt="İstanbul Açık Veri Haritaları logosu" width="88" height="88" />
</a>

# İstanbul Açık Veri Haritaları

İBB Açık Veri Portalı'ndaki 23 konum katmanını tarayıcıda arayan, filtreleyen ve haritada gösteren açık kaynak web uygulaması.

[**Uygulamayı aç**](https://atacanymc.com.tr/ibb-acikveri-haritalari/) ·
[Veri kataloğu](docs/DATASETS.md) ·
[Mimari](docs/ARCHITECTURE.md) ·
[English](README.en.md)

[![Code Quality](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/quality.yml)
[![Deploy](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml/badge.svg)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/actions/workflows/deploy.yml)
[![Sürüm](https://img.shields.io/github/v/release/AtaCanYmc/ibb-acikveri-haritalari?label=s%C3%BCr%C3%BCm)](https://github.com/AtaCanYmc/ibb-acikveri-haritalari/releases)
[![Lisans: Apache 2.0](https://img.shields.io/badge/lisans-Apache_2.0-blue.svg)](LICENSE.md)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshots/home-dark.png" />
  <img src="docs/images/screenshots/home-light.png" alt="Ana sayfa: İBB veri setlerindeki konumlardan oluşan İstanbul nokta haritası ve katman araması" width="100%" />
</picture>

<table>
  <tr>
    <td width="76%">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/images/screenshots/map-dark.png" />
        <img src="docs/images/screenshots/map-light.png" alt="Harita ekranı: solda kayıt listesi ve filtreler, sağda kümelenmiş noktalar" />
      </picture>
    </td>
    <td width="24%"><img src="docs/images/screenshots/map-mobile.png" alt="Telefonda itfaiye istasyonları haritası" /></td>
  </tr>
</table>

Ana sayfadaki haritada kıyı çizgisi yoktur. Boğaz, göller ve Adalar yalnızca veri setlerindeki koordinatlardan ortaya çıkar.

## İçindekiler

- [Ne yapar](#ne-yapar)
- [Katmanlar](#katmanlar)
- [Hızlı başlangıç](#hızlı-başlangıç)
- [Nasıl çalışır](#nasıl-çalışır)
- [Bilinen sınırlar](#bilinen-sınırlar)
- [Geliştirme](#geliştirme)
- [Veri kaynağı ve lisans](#veri-kaynağı-ve-lisans)
- [İlgili projeler](#i̇lgili-projeler)

## Ne yapar

- **Arama ve filtre.** `Ctrl/Cmd + K` ile katman değiştirin. Kayıtları ilçe, mahalle, tür, metin, harita alanı veya 1–25 km yarıçapa göre süzün.
- **Paylaşılabilir ekran.** Katman, kamera ve filtreler URL'de tutulur. Örnek: [`?map=hastaneler&q=kadıköy`](https://atacanymc.com.tr/ibb-acikveri-haritalari/?map=hastaneler&q=kad%C4%B1k%C3%B6y).
- **Analiz.** Isı haritası, mesafe ölçümü, ilçelere göre dağılım ve Google Maps'e aktarılan çok duraklı rota.
- **Çevrimdışı kullanım.** Açılan katmanlar tarayıcıda saklanır. Ağ hatasında son kayıtlı veri, durumu belirtilerek gösterilir. Uygulama PWA olarak kurulabilir.
- **Dışa aktarma.** GeoJSON, CSV, JSON, PNG ve tek dosyalık HTML harita.
- **İki harita motoru.** Varsayılan Leaflet görünümü ve isteğe bağlı yüklenen MapLibre GL vektör görünümü.
- **Erişilebilirlik.** Klavyeyle gezinme, açık, koyu ve yüksek kontrast temalar, azaltılmış hareket desteği.

## Katmanlar

| Kategori | Katman | İçerik |
| --- | ---: | --- |
| Sağlık | 5 | Hastaneler, aile sağlığı merkezleri, veterinerler, ağız ve diş sağlığı merkezleri, tüm sağlık kurumları |
| Belediye | 4 | Hizmet lokasyonları, çözüm merkezleri, atık tesisleri, katı atık aktarma istasyonları |
| Ulaşım | 3 | İSPARK otoparkları, İstanbulkart dolum merkezleri, akaryakıt istasyonları |
| Yaşam | 3 | Halk Ekmek büfeleri, semt pazarları (balıkçılı ve balıkçısız) |
| Afet | 2 | İtfaiye istasyonları, cankurtaran noktaları |
| Dijital Hizmetler | 2 | İBB WiFi noktaları, Tech Istanbul merkezleri |
| Eğitim | 2 | İSMEK merkezleri, İBB öğrenci yurtları |
| Kültür | 1 | Şehir Tiyatroları sahneleri |
| Tarih | 1 | Kültür Varlıkları Envanteri |

Katman kimlikleri, kayıt sayıları ve portal bağlantıları: [docs/DATASETS.md](docs/DATASETS.md).

## Hızlı başlangıç

Node.js 22.12 veya üstü gerekir. API anahtarı gerekmez.

```bash
git clone https://github.com/AtaCanYmc/ibb-acikveri-haritalari.git
cd ibb-acikveri-haritalari
npm install
npm run dev
```

Uygulama `http://localhost:5173/ibb-acikveri-haritalari/` adresinde açılır.

| Değişken | Zorunlu | Etkisi |
| --- | --- | --- |
| `VITE_CARTO_API_KEY` | Hayır | Tanımlanırsa raster görünüm OpenStreetMap yerine [CARTO](https://carto.com/basemaps/) karolarını kullanır. Örnek: [`.env.example`](.env.example) |

## Nasıl çalışır

Uygulamanın sunucusu yoktur. Tarayıcı, portalın CKAN Datastore uçlarını [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js) 0.4 ile JSONP üzerinden sorgular. Yanıt Zod ile doğrulanır, koordinatlar ayrıştırılır, hatalı ve yinelenen kayıtlar ayıklanır. Sonuç yerel önbelleğe yazılır ve haritada çizilir.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/system-architecture-dark.svg" />
  <img src="docs/images/system-architecture.svg" alt="Veri, iş ve sunum katmanlarından oluşan sistem mimarisi" width="100%" />
</picture>

| Alan | Araçlar |
| --- | --- |
| Çekirdek | React 19, TypeScript 5.9, Vite 7, Tailwind CSS 4 |
| Harita | Leaflet 1.9, React-Leaflet 5, MapLibre GL 6 |
| Veri | `istanbul-open-data-js` 0.4, Zod 4 |
| Test | Vitest, Testing Library, Playwright, Lighthouse CI |

Veri akışı, URL parametreleri, önbellek ve dizin yapısı: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Bilinen sınırlar

- **Canlı doluluk yoktur.** İSPARK katmanı otopark konumu ve kapasitesini gösterir, anlık boş yer sayısını göstermez.
- **İki katman kısmi yüklenir.** "Tüm Sağlık Kurumları" 20.469 kaydın 2.500'ünü, "Kültür Varlıkları Envanteri" 35.897 kaydın 2.000'ini yükler.
- **Koordinatsız kayıtlar çizilmez.** İBB WiFi veri setindeki 4.978 satırın çoğunda koordinat `0, 0` olduğu için haritada 1.226 nokta görünür.
- **Kişi başına oran henüz yoktur.** İlçe karşılaştırması kayıt sayısını gösterir. İstanbul ilçe nüfusları [yol haritasındadır](ROADMAP.md).

Sayılar 29 Aralık 2026 tarihinde portaldan ölçülmüştür.

## Geliştirme

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Tip kontrolü ve üretim derlemesi |
| `npm run lint` | ESLint |
| `npm test -- --run` | Birim ve bileşen testleri |
| `npm run test:e2e` | Playwright testleri (önce `npm run build`) |
| `npm run generate:city-dots` | Ana sayfadaki nokta haritasını portaldan yeniden üretir |
| `make verify` | CI'daki lint, tip, test, audit, derleme ve E2E adımları |

`main` dalına giren her değişiklik [GitHub Pages'e yayınlanır](.github/workflows/deploy.yml). Sürümleri ve [CHANGELOG.md](CHANGELOG.md) dosyasını release-please üretir.

Katkı kuralları ve yeni katman ekleme adımları [CONTRIBUTING.md](CONTRIBUTING.md) dosyasındadır. Arayüz kuralları için [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md), güvenlik bildirimi için [SECURITY.md](SECURITY.md) dosyasına bakın.

## Veri kaynağı ve lisans

- Veriler [İBB Açık Veri Portalı](https://data.ibb.gov.tr)'ndan alınır ve [İBB Açık Veri Lisansı](https://data.ibb.gov.tr/license) koşullarına tabidir.
- Altlık haritalar: [OpenStreetMap](https://www.openstreetmap.org/copyright) katkıcıları, [CARTO](https://carto.com/attributions) ve [OpenFreeMap](https://openfreemap.org).
- Kaynak kod [Apache 2.0](LICENSE.md), Inter yazı tipi SIL OFL 1.1 ile lisanslıdır.

Bu bağımsız bir projedir. İstanbul Büyükşehir Belediyesi'nin resmî uygulaması değildir.

## İlgili projeler

- [`istanbul-open-data-js`](https://github.com/AtaCanYmc/istanbul-open-data-js): bu uygulamanın kullandığı TypeScript SDK, CLI ve MCP sunucusu.
- [`izbb-acikveri-haritalari`](https://github.com/AtaCanYmc/izbb-acikveri-haritalari): İzmir için aynı uygulama.
- [`izmir-open-data-js`](https://github.com/AtaCanYmc/izmir-open-data-js): İzmir açık veri SDK'sı.

import type {MapPoint} from "../types/mapData.ts";
import {sanitizeTextField} from "../utils/mapPointBuilders.ts";
import {istanbulOpenDataClient} from "./istanbulOpenDataClient.ts";
import {
    adaptDatastorePayload,
    executeWithResilience,
    type DatastoreFieldMapping,
} from "./mapDataAdapter.ts";

interface DatastoreLoaderConfig {
    resourceId: string;
    limit?: number;
    filters?: Record<string, string | number | boolean | string[]>;
    mapping: DatastoreFieldMapping;
}

const loadDatastoreLayer = async (config: DatastoreLoaderConfig): Promise<MapPoint[]> => {
    return executeWithResilience(`ckan:${config.mapping.prefix}`, async () => {
        const page = await istanbulOpenDataClient.ckan.searchDatastore(config.resourceId, {
            limit: config.limit ?? 2000,
            ...(config.filters ? {filters: config.filters} : {}),
        });
        return adaptDatastorePayload(page, config.mapping);
    });
};

export const IBB_RESOURCES = {
    ISPARK: 'f4f56e58-5210-4f17-b852-effe356a890c',
    ISTANBULKART: 'f4a205d7-39fd-4900-b7e7-d4a11c0b076d',
    AKARYAKIT: '5625860c-d79a-446f-898e-2aa2b9099bc8',
    IBB_WIFI: '5d0a0b1e-9e56-4038-b966-7d3e7b46f882',
    TECH_ISTANBUL: 'd9dc3b58-cd65-4c28-9c7d-933f8cb65a73',
    SAGLIK_KURUMLARI: 'f2154883-68e3-41dc-b2be-a6c2eb721c9e',
    ITFAIYE: 'c611b9a1-8a1a-44a9-816b-eb6dfcd37c42',
    CANKURTARAN: 'aebcd207-3dbe-4637-875f-11695451e527',
    HALK_EKMEK: 'c94de59a-6f4e-4cf3-90d2-2aeb33b2489f',
    SEMT_PAZARLARI: '78d6e0eb-9012-43c1-9eb1-cd30f743f3a8',
    SEMT_PAZARLARI_DIGER: 'c80b921a-ef74-49c6-b1dc-a6fe1b73c67c',
    IBB_LOKASYON: 'dc2a3d95-d65d-404e-a5d9-24df34cb8d2d',
    COZUM_MERKEZLERI: 'c2f23d69-ab98-4fc5-b409-f267c7b528f3',
    ATIK_TESISLERI: '2f48973e-b8c1-468a-b03d-4c76dfa33926',
    KATI_ATIK_AKTARMA: 'fb985870-da72-4601-93e0-bdf34feada98',
    ISMEK: 'f142011c-8b6c-4e4d-8413-343d148ef585',
    OGRENCI_YURTLARI: 'afbf04f8-0cd2-463f-bd3f-a7c1ae27ec48',
    SEHIR_TIYATROLARI: '79465ce9-8755-4b57-8e6c-def0c0caadc8',
    KULTUR_VARLIKLARI: '8be73973-dc72-4e61-aea9-43c8f5ca4605',
} as const;

export const loadIsparkParkings = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.ISPARK,
        limit: 1000,
        mapping: {
            prefix: 'ispark',
            titleKeys: ['PARK_NAME', 'LOCATION_NAME'],
            fallbackTitle: 'İSPARK Otoparkı',
            districtKeys: ['COUNTY_NAME'],
            addressKeys: ['LOCATION_NAME', 'COUNTY_NAME'],
            badgeKeys: ['PARK_TYPE_DESC'],
            buildBadge: (r) => {
                const cap = sanitizeTextField(r.CAPACITY_OF_PARK);
                const type = sanitizeTextField(r.PARK_TYPE_DESC);
                if (cap && type) return `${type} • ${cap} araç`;
                if (cap) return `Kapasite: ${cap}`;
                return type;
            },
            buildDetails: (r) => {
                const lines: string[] = [];
                const cap = sanitizeTextField(r.CAPACITY_OF_PARK);
                const hours = sanitizeTextField(r.WORKING_TIME);
                const type = sanitizeTextField(r.PARK_TYPE_DESC);
                if (type) lines.push(`Tür: ${type}`);
                if (cap) lines.push(`Kapasite: ${cap} araç`);
                if (hours) lines.push(`Çalışma Saatleri: ${hours}`);
                return lines;
            },
        },
    });

export const loadIstanbulkartCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.ISTANBULKART,
        limit: 4000,
        mapping: {
            prefix: 'istanbulkart',
            titleKeys: ['ADDRESS', 'COUNTY_NAME'],
            fallbackTitle: 'İstanbulkart Dolum Noktası',
            districtKeys: ['COUNTY_NAME'],
            addressKeys: ['ADDRESS', 'COUNTY_NAME'],
            buildBadge: () => 'Dolum Merkezi',
        },
    });

export const loadFuelStations = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.AKARYAKIT,
        limit: 1000,
        mapping: {
            prefix: 'akaryakit',
            titleKeys: ['station_name'],
            fallbackTitle: 'Akaryakıt İstasyonu',
            districtKeys: ['district_name'],
            neighborhoodKeys: ['neighborhood_name'],
            badgeKeys: ['fuel_distribution_company', 'fuel_type'],
            buildDetails: (r) => {
                const lines: string[] = [];
                const fuel = sanitizeTextField(r.fuel_type);
                const company = sanitizeTextField(r.fuel_distribution_company);
                const lpg = sanitizeTextField(r.lpg_distribution_company);
                if (company) lines.push(`Dağıtıcı: ${company}`);
                if (fuel) lines.push(`Yakıt Türü: ${fuel}`);
                if (lpg) lines.push(`LPG: ${lpg}`);
                return lines;
            },
        },
    });

export const loadIbbWifiPoints = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.IBB_WIFI,
        limit: 5000,
        mapping: {
            prefix: 'ibb-wifi',
            titleKeys: ['location', 'location_code'],
            fallbackTitle: 'İBB WiFi Noktası',
            badgeKeys: ['location_type', 'location_group'],
            descriptionKeys: ['location_group'],
            buildDetails: (r) => {
                const lines: string[] = [];
                const group = sanitizeTextField(r.location_group);
                const type = sanitizeTextField(r.location_type);
                const code = sanitizeTextField(r.location_code);
                if (group) lines.push(`Grup: ${group}`);
                if (type) lines.push(`Tür: ${type}`);
                if (code) lines.push(`Kod: ${code}`);
                return lines;
            },
        },
    });

export const loadTechIstanbulCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.TECH_ISTANBUL,
        limit: 100,
        mapping: {
            prefix: 'tech-istanbul',
            titleKeys: ['Teknololi Merkezi Adi'],
            fallbackTitle: 'Tech Istanbul Merkezi',
            addressKeys: ['Adres'],
            buildBadge: (r) => {
                const area = sanitizeTextField(r.Metrekare);
                return area ? `${area} m²` : 'Teknoloji Merkezi';
            },
            buildDetails: (r) => {
                const lines: string[] = [];
                const opened = sanitizeTextField(r['Acilis Tarihi']);
                const area = sanitizeTextField(r.Metrekare);
                if (opened) lines.push(`Açılış: ${opened}`);
                if (area) lines.push(`Alan: ${area} m²`);
                return lines;
            },
        },
    });

const saglikMapping = (prefix: string, fallbackTitle: string): DatastoreFieldMapping => ({
    prefix,
    titleKeys: ['Saglik Tesisi Adi'],
    fallbackTitle,
    districtKeys: ['Ilce Adi'],
    neighborhoodKeys: ['Mahalle Adi'],
    addressKeys: ['ADRES'],
    badgeKeys: ['Alt Kategori', 'Ana Kategori'],
    buildDetails: (r) => {
        const lines: string[] = [];
        const alt = sanitizeTextField(r['Alt Kategori']);
        if (alt) lines.push(`Kategori: ${alt}`);
        return lines;
    },
});

/** Exact categories: a full-text "Hastane" query misses "Hastanesi" and matches street names. */
const HOSPITAL_CATEGORIES = [
    'Özel Hastane',
    'Devlet Hastanesi',
    'Şehir Hastanesi',
    'Eğitim Araştırma Hastanesi',
    'Üniversite Hastanesi',
    'Kadın Doğum ve Çocuk Hastanesi',
];

export const loadHospitals = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SAGLIK_KURUMLARI,
        limit: 1000,
        filters: {'Alt Kategori': HOSPITAL_CATEGORIES},
        mapping: saglikMapping('hastane', 'Hastane'),
    });

export const loadFamilyHealthCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SAGLIK_KURUMLARI,
        limit: 2000,
        filters: {'Alt Kategori': 'Aile Sağlığı Merkezi'},
        mapping: saglikMapping('asm', 'Aile Sağlığı Merkezi'),
    });

export const loadVeterinaryClinics = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SAGLIK_KURUMLARI,
        limit: 2000,
        filters: {'Alt Kategori': 'Veteriner'},
        mapping: saglikMapping('veteriner', 'Veteriner Kliniği'),
    });

export const loadDentalCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SAGLIK_KURUMLARI,
        limit: 2000,
        filters: {'Alt Kategori': 'Özel Ağız ve Diş Sağlığı Merkezleri'},
        mapping: saglikMapping('dis-sagligi', 'Ağız ve Diş Sağlığı Merkezi'),
    });

export const loadAllHealthInstitutions = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SAGLIK_KURUMLARI,
        limit: 2500,
        mapping: saglikMapping('saglik', 'Sağlık Kurumu'),
    });

export const loadFireStations = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.ITFAIYE,
        limit: 500,
        mapping: {
            prefix: 'itfaiye',
            titleKeys: ['ITFAIYE_BIRIM_ADI'],
            fallbackTitle: 'İtfaiye İstasyonu',
            addressKeys: ['ITFAIYE_LOKASYON'],
            coordKeys: ['Koordinat'],
            buildBadge: () => 'İBB İtfaiye',
        },
    });

export const loadLifeguardBeaches = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.CANKURTARAN,
        limit: 200,
        mapping: {
            prefix: 'cankurtaran',
            titleKeys: ['Plaj Adi'],
            fallbackTitle: 'Cankurtaran Noktası',
            coordKeys: ['Baslangic Koordinati', 'Bitis Koordinati'],
            buildBadge: (r) => {
                const staff = sanitizeTextField(r['Personel Sayisi']);
                return staff ? `${staff} personel` : 'Cankurtaran';
            },
            buildDetails: (r) => {
                const staff = sanitizeTextField(r['Personel Sayisi']);
                return staff ? [`Cankurtaran Personeli: ${staff}`] : [];
            },
        },
    });

export const loadHalkEkmekKiosks = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.HALK_EKMEK,
        limit: 1000,
        mapping: {
            prefix: 'halk-ekmek',
            titleKeys: ['BUFE ADI'],
            fallbackTitle: 'Halk Ekmek Büfesi',
            districtKeys: ['ILCE'],
            neighborhoodKeys: ['MAHALLE'],
            buildBadge: () => 'Halk Ekmek',
        },
    });

const pazarMapping = (prefix: string, coordKey: string): DatastoreFieldMapping => ({
    prefix,
    titleKeys: ['Pazar Adi'],
    fallbackTitle: 'Semt Pazarı',
    districtKeys: ['Ilce'],
    neighborhoodKeys: ['Mahalle'],
    addressKeys: ['Mahalle', 'Cadde', 'Sokak', 'Ilce'],
    coordKeys: [coordKey],
    buildBadge: (r) => {
        const day = sanitizeTextField(r.Gun);
        const type = sanitizeTextField(r['Pazar Tipi']);
        if (day && type) return `${day} • ${type}`;
        return day ?? type;
    },
    buildDetails: (r) => {
        const lines: string[] = [];
        const day = sanitizeTextField(r.Gun);
        const type = sanitizeTextField(r['Pazar Tipi']);
        if (day) lines.push(`Pazar Günü: ${day}`);
        if (type) lines.push(`Pazar Tipi: ${type}`);
        return lines;
    },
});

export const loadMarketPlaces = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SEMT_PAZARLARI,
        limit: 1000,
        mapping: pazarMapping('pazar', 'Koordinat'),
    });

export const loadOtherMarketPlaces = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SEMT_PAZARLARI_DIGER,
        limit: 500,
        mapping: pazarMapping('pazar-diger', 'Konum'),
    });

export const loadMunicipalServicePoints = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.IBB_LOKASYON,
        limit: 1500,
        mapping: {
            prefix: 'ibb-lokasyon',
            titleKeys: ['LOCATION_NAME'],
            fallbackTitle: 'İBB Hizmet Lokasyonu',
            buildBadge: () => 'İBB Birimi',
        },
    });

export const loadSolutionCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.COZUM_MERKEZLERI,
        limit: 200,
        mapping: {
            prefix: 'cozum-merkezi',
            titleKeys: ['BIRIM ADI'],
            fallbackTitle: 'İBB Çözüm Merkezi',
            districtKeys: ['ILCE'],
            neighborhoodKeys: ['MAHALLE'],
            addressKeys: ['ADRES'],
            descriptionKeys: ['ADRES TARIFI'],
            buildBadge: () => 'Çözüm Merkezi',
        },
    });

export const loadWasteFacilities = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.ATIK_TESISLERI,
        limit: 200,
        mapping: {
            prefix: 'atik-tesisi',
            titleKeys: ['facility_name'],
            fallbackTitle: 'Atık Tesisi',
            districtKeys: ['county'],
            neighborhoodKeys: ['neighborhood_name'],
            addressKeys: ['address'],
            coordKeys: ['shape'],
            badgeKeys: ['status', 'located_region_name'],
        },
    });

export const loadSolidWasteTransferStations = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.KATI_ATIK_AKTARMA,
        limit: 100,
        mapping: {
            prefix: 'atik-aktarma',
            titleKeys: ['AKTARMA ISTASYONLARI'],
            fallbackTitle: 'Katı Atık Aktarma İstasyonu',
            addressKeys: ['ADRES'],
            buildBadge: (r) => {
                const area = sanitizeTextField(r['YUZOLCUMU (m2)']);
                return area ? `${area} m²` : 'Aktarma İstasyonu';
            },
        },
    });

export const loadIsmekCenters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.ISMEK,
        limit: 500,
        mapping: {
            prefix: 'ismek',
            titleKeys: ['MERKEZ ADI'],
            fallbackTitle: 'Enstitü İstanbul İSMEK',
            districtKeys: ['ILCE'],
            addressKeys: ['ADRES'],
            buildBadge: () => 'İSMEK',
        },
    });

export const loadStudentDormitories = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.OGRENCI_YURTLARI,
        limit: 100,
        mapping: {
            prefix: 'ogrenci-yurdu',
            titleKeys: ['Merkez Adi'],
            fallbackTitle: 'İBB Öğrenci Yurdu',
            districtKeys: ['ILCE'],
            buildBadge: () => 'Öğrenci Yurdu',
        },
    });

export const loadCityTheaters = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.SEHIR_TIYATROLARI,
        limit: 1500,
        mapping: {
            prefix: 'tiyatro',
            titleKeys: ['THEATER_NAME'],
            fallbackTitle: 'İBB Şehir Tiyatrosu Sahnesi',
            badgeKeys: ['PLAY_CATEGORY', 'PLAY_TYPE'],
            descriptionKeys: ['PLAY_NAME'],
            buildDetails: (r) => {
                const play = sanitizeTextField(r.PLAY_NAME);
                const cat = sanitizeTextField(r.PLAY_CATEGORY);
                const lines: string[] = [];
                if (play) lines.push(`Örnek Oyun: ${play}`);
                if (cat) lines.push(`Kategori: ${cat}`);
                return lines;
            },
        },
    });

export const loadCulturalHeritage = () =>
    loadDatastoreLayer({
        resourceId: IBB_RESOURCES.KULTUR_VARLIKLARI,
        limit: 2000,
        mapping: {
            prefix: 'kultur-varligi',
            titleKeys: ['monument_name', 'other_names'],
            fallbackTitle: 'Kültür Varlığı',
            districtKeys: ['district_name'],
            neighborhoodKeys: ['neighborhood_name'],
            badgeKeys: ['monument_type', 'cultural_period'],
            buildDetails: (r) => {
                const lines: string[] = [];
                const period = sanitizeTextField(r.cultural_period);
                const type = sanitizeTextField(r.monument_type);
                const built = sanitizeTextField(r.construction_date);
                const status = sanitizeTextField(r.registration_status);
                if (type) lines.push(`Tür: ${type}`);
                if (period) lines.push(`Dönem: ${period}`);
                if (built) lines.push(`Yapım Tarihi: ${built}`);
                if (status) lines.push(`Tescil Durumu: ${status}`);
                return lines;
            },
        },
    });

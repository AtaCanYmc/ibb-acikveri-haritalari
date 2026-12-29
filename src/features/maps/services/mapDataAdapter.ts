import {extractCoordinates, normalizeCoordinate, toGeoJSON} from "istanbul-open-data-js";
import type {MapPoint, MapPointAction} from "../types/mapData.ts";
import {createGoogleMapsUrl, createPhoneUrl} from "../utils/mapLinks.ts";
import {
    buildMapPointId,
    createMapPoint,
    deduplicateMapPoints,
    formatCleanAddress,
    geoJsonPositionToLatLng,
    isValidCoordinate,
    sanitizeTextField,
} from "../utils/mapPointBuilders.ts";
import type {DataAdaptationStats} from "./dataHealth.ts";
import {
    extractDatastoreRecords,
    geoJsonFeatureCollectionSchema,
    type RawDatastoreRecord,
} from "./mapDataSchemas.ts";

export interface AdaptedDatasetResult {
    points: MapPoint[];
    stats: DataAdaptationStats;
}

let lastAdaptationStats: DataAdaptationStats | null = null;

export const consumeLastAdaptationStats = (): DataAdaptationStats | null => {
    const snapshot = lastAdaptationStats;
    lastAdaptationStats = null;
    return snapshot;
};

const finalizeAdaptedPoints = (
    rawCount: number,
    invalidSchemaCount: number,
    validSchemaCount: number,
    preDedupePoints: MapPoint[],
): AdaptedDatasetResult => {
    const invalidCoordCount = Math.max(0, validSchemaCount - preDedupePoints.length);
    const deduped = deduplicateMapPoints(preDedupePoints);
    const duplicateCount = Math.max(0, preDedupePoints.length - deduped.length);

    const stats: DataAdaptationStats = {
        rawCount,
        validCount: deduped.length,
        invalidSchemaCount,
        invalidCoordCount,
        duplicateCount,
    };
    lastAdaptationStats = stats;

    return {points: deduped, stats};
};

export interface RetryOptions {
    maxRetries?: number;
    baseDelayMs?: number;
    timeoutMs?: number;
}

const DEFAULT_ADAPTER_TIMEOUT_MS = 15_000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = async <T>(promise: Promise<T>, timeoutMs: number, label: string): Promise<T> => {
    if (timeoutMs <= 0) {
        return promise;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    try {
        return await Promise.race([
            promise,
            new Promise<never>((_, reject) => {
                timeoutId = setTimeout(() => {
                    reject(new Error(`[${label}] İstek zaman aşımına uğradı (${timeoutMs}ms)`));
                }, timeoutMs);
            }),
        ]);
    } finally {
        if (timeoutId !== undefined) {
            clearTimeout(timeoutId);
        }
    }
};

export const executeWithResilience = async <T>(
    loaderName: string,
    operation: () => Promise<T>,
    options: RetryOptions = {},
): Promise<T> => {
    const maxRetries = options.maxRetries ?? 1;
    const baseDelayMs = options.baseDelayMs ?? 300;
    const timeoutMs = options.timeoutMs ?? DEFAULT_ADAPTER_TIMEOUT_MS;

    let lastError: unknown;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await withTimeout(operation(), timeoutMs, loaderName);
        } catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                await sleep(baseDelayMs * (attempt + 1));
            }
        }
    }

    console.error(
        `[${loaderName}] Veri yükleme hatası:`,
        lastError instanceof Error ? lastError.message : lastError,
    );
    throw lastError;
};

const createRouteAction = (latitude: number, longitude: number): MapPointAction => ({
    id: 'route',
    label: 'Yol Tarifi',
    href: createGoogleMapsUrl(latitude, longitude),
    external: true,
});

const createPhoneAction = (phone?: string): MapPointAction | null => {
    const cleanedPhone = sanitizeTextField(phone);
    if (!cleanedPhone) {
        return null;
    }

    return {
        id: 'call',
        label: 'Ara',
        href: createPhoneUrl(cleanedPhone),
    };
};

const compactActions = (actions: Array<MapPointAction | null>): MapPointAction[] => {
    return actions.filter((action): action is MapPointAction => action !== null);
};

export const normalizeToValidatedGeoJson = <P extends Record<string, unknown>>(rawItems: P[]) => {
    const collection = toGeoJSON<P>(rawItems);
    const parsed = geoJsonFeatureCollectionSchema.safeParse(collection);
    if (!parsed.success) {
        return {type: "FeatureCollection" as const, features: []};
    }
    return parsed.data;
};

const isInIstanbulBounds = (latitude: number, longitude: number): boolean => {
    return latitude >= 40.5 && latitude <= 41.8 && longitude >= 27.5 && longitude <= 30.2;
};

const parseCoordinateString = (raw: unknown): { latitude: number; longitude: number } | null => {
    if (typeof raw !== "string") {
        return null;
    }

    // WKT POINT (lng lat)
    const wktMatch = raw.match(/POINT\s*\(\s*([-+]?\d+(?:\.\d+)?)\s+([-+]?\d+(?:\.\d+)?)\s*\)/i);
    if (wktMatch) {
        const a = Number(wktMatch[1]);
        const b = Number(wktMatch[2]);
        if (isValidCoordinate(b, a) && isInIstanbulBounds(b, a)) {
            return {latitude: b, longitude: a};
        }
        if (isValidCoordinate(a, b) && isInIstanbulBounds(a, b)) {
            return {latitude: a, longitude: b};
        }
    }

    // "lat, lng" or "lat; lng"
    const pairMatch = raw.match(/^\s*([-+]?\d+(?:[.,]\d+)?)\s*[,;\s]\s*([-+]?\d+(?:[.,]\d+)?)\s*$/);
    if (pairMatch) {
        const a = Number(pairMatch[1].replace(',', '.'));
        const b = Number(pairMatch[2].replace(',', '.'));
        if (isValidCoordinate(a, b) && isInIstanbulBounds(a, b)) {
            return {latitude: a, longitude: b};
        }
        if (isValidCoordinate(b, a) && isInIstanbulBounds(b, a)) {
            return {latitude: b, longitude: a};
        }
    }

    return null;
};

/**
 * The health institution and student dormitory datasets name their columns
 * "Latitude" / "Longitude", which extractCoordinates (0.4.0) does not look up.
 */
const extractTitleCaseCoordinates = (record: Record<string, unknown>): [number, number] | null => {
    const longitude = normalizeCoordinate(record.Longitude);
    const latitude = normalizeCoordinate(record.Latitude);
    return longitude !== null && latitude !== null ? [longitude, latitude] : null;
};

/**
 * Extracts validated Leaflet { latitude, longitude } coordinates from an Istanbul
 * CKAN Datastore record (supports standard numeric/string lat/lng fields via
 * istanbul-open-data-js, WKT POINT strings, and "lat, lng" coordinate strings).
 */
export const extractLeafletLatLng = (
    item: unknown,
    extraCoordKeys: string[] = ['Koordinat', 'Konum', 'shape', 'Baslangic Koordinati'],
): { latitude: number; longitude: number } | null => {
    if (!item || typeof item !== 'object') {
        return null;
    }

    const record = item as Record<string, unknown>;
    const pos = extractCoordinates(record) ?? extractTitleCaseCoordinates(record);
    if (pos) {
        const latLng = geoJsonPositionToLatLng(pos);
        if (latLng && isInIstanbulBounds(latLng.latitude, latLng.longitude)) {
            return latLng;
        }
        // Handle occasional swapped lat/lng columns
        if (latLng && isInIstanbulBounds(latLng.longitude, latLng.latitude)) {
            return {latitude: latLng.longitude, longitude: latLng.latitude};
        }
    }

    for (const key of extraCoordKeys) {
        const parsed = parseCoordinateString(record[key]);
        if (parsed) {
            return parsed;
        }
    }

    return null;
};

export interface DatastoreFieldMapping {
    prefix: string;
    titleKeys: string[];
    fallbackTitle: string;
    districtKeys?: string[];
    neighborhoodKeys?: string[];
    addressKeys?: string[];
    badgeKeys?: string[];
    descriptionKeys?: string[];
    phoneKeys?: string[];
    coordKeys?: string[];
    buildDetails?: (record: RawDatastoreRecord) => string[];
    buildBadge?: (record: RawDatastoreRecord) => string | undefined;
}

const pickFirstText = (record: RawDatastoreRecord, keys?: string[]): string | undefined => {
    if (!keys) return undefined;
    for (const key of keys) {
        const value = sanitizeTextField(record[key]);
        if (value) {
            return value;
        }
    }
    return undefined;
};

export const adaptDatastorePayload = (
    rawPayload: unknown,
    mapping: DatastoreFieldMapping,
): MapPoint[] => {
    const records = extractDatastoreRecords(rawPayload);
    const points: MapPoint[] = [];

    for (let index = 0; index < records.length; index++) {
        const record = records[index];
        const coords = extractLeafletLatLng(record, mapping.coordKeys);
        if (!coords) {
            continue;
        }

        const title = pickFirstText(record, mapping.titleKeys) ?? mapping.fallbackTitle;
        const district = pickFirstText(record, mapping.districtKeys);
        const neighborhood = pickFirstText(record, mapping.neighborhoodKeys);
        const address = mapping.addressKeys
            ? formatCleanAddress(mapping.addressKeys.map((key) => record[key]), ', ')
            : undefined;
        const subtitle = formatCleanAddress([district, neighborhood]) ?? address;
        const description = pickFirstText(record, mapping.descriptionKeys) ?? (address && address !== subtitle ? address : undefined);
        const badge = mapping.buildBadge ? mapping.buildBadge(record) : pickFirstText(record, mapping.badgeKeys);
        const phone = pickFirstText(record, mapping.phoneKeys);

        const detailLines = (mapping.buildDetails ? mapping.buildDetails(record) : []).filter(Boolean);
        if (address && !detailLines.some((line) => line.includes(address))) {
            detailLines.push(`Adres: ${address}`);
        }

        const rawId = sanitizeTextField(record._id) ?? index;
        points.push(
            createMapPoint({
                id: buildMapPointId(mapping.prefix, `${rawId}-${title}`, index),
                type: mapping.prefix,
                title,
                subtitle,
                description,
                latitude: coords.latitude,
                longitude: coords.longitude,
                district,
                neighborhood,
                badge,
                detailLines,
                actions: compactActions([
                    createPhoneAction(phone),
                    createRouteAction(coords.latitude, coords.longitude),
                ]),
            }),
        );
    }

    return finalizeAdaptedPoints(records.length, 0, records.length, points).points;
};

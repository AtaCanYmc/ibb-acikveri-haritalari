import {describe, expect, it} from 'vitest';
import {
    adaptDatastorePayload,
    extractLeafletLatLng,
    normalizeToValidatedGeoJson,
} from './mapDataAdapter.ts';
import {mapRegistry, TOTAL_CATEGORY_COUNT, TOTAL_MAP_COUNT} from '../config/mapRegistry.ts';

describe('mapDataAdapter (istanbul-open-data-js)', () => {
    it('extracts coordinates from numeric lat/lng, WKT POINT, and comma-separated strings', () => {
        expect(extractLeafletLatLng({LATITUDE: 41.0488, LONGITUDE: 28.9879})).toEqual({
            latitude: 41.0488,
            longitude: 28.9879,
        });
        expect(extractLeafletLatLng({shape: 'POINT (28.9715 41.0389)'})).toEqual({
            latitude: 41.0389,
            longitude: 28.9715,
        });
        expect(extractLeafletLatLng({Koordinat: '41.04882, 28.050901'})).toEqual({
            latitude: 41.04882,
            longitude: 28.050901,
        });
        expect(extractLeafletLatLng({latitude: 0, longitude: 0})).toBeNull();
    });

    it('reads the title-case Latitude/Longitude columns of the health and dormitory datasets', () => {
        expect(extractLeafletLatLng({Latitude: 41.139505, Longitude: 29.086857})).toEqual({
            latitude: 41.139505,
            longitude: 29.086857,
        });
        // The dormitory dataset ships padded strings.
        expect(extractLeafletLatLng({Latitude: '40.9950413', Longitude: ' 28.7133814'})).toEqual({
            latitude: 40.9950413,
            longitude: 28.7133814,
        });
        expect(extractLeafletLatLng({Latitude: 0, Longitude: 0})).toBeNull();
        expect(extractLeafletLatLng({Latitude: 41.1, Longitude: null})).toBeNull();
    });

    it('adapts CKAN datastore records, drops invalid coords, and deduplicates', () => {
        const points = adaptDatastorePayload(
            {
                records: [
                    {_id: 1, PARK_NAME: 'Taksim Otopark', COUNTY_NAME: 'BEYOĞLU', LATITUDE: 41.0369, LONGITUDE: 28.985},
                    {_id: 2, PARK_NAME: 'Taksim Otopark', COUNTY_NAME: 'BEYOĞLU', LATITUDE: 41.0369, LONGITUDE: 28.985},
                    {_id: 3, PARK_NAME: 'Geçersiz', COUNTY_NAME: 'BEYOĞLU', LATITUDE: 0, LONGITUDE: 0},
                ],
            },
            {
                prefix: 'ispark',
                titleKeys: ['PARK_NAME'],
                fallbackTitle: 'İSPARK',
                districtKeys: ['COUNTY_NAME'],
            },
        );
        expect(points).toHaveLength(1);
        expect(points[0].title).toBe('Taksim Otopark');
        expect(points[0].district).toBe('BEYOĞLU');
        expect(points[0].actions?.map((a) => a.id)).toEqual(['route']);
    });

    it('normalizes records to RFC 7946 GeoJSON FeatureCollection', () => {
        const fc = normalizeToValidatedGeoJson([
            {name: 'Kadıköy', LATITUDE: 40.99, LONGITUDE: 29.02},
        ]);
        expect(fc.type).toBe('FeatureCollection');
        expect(fc.features).toHaveLength(1);
        expect(fc.features[0].geometry.coordinates).toEqual([29.02, 40.99]);
    });

    it('validates mapRegistry integrity', () => {
        expect(TOTAL_MAP_COUNT).toBe(mapRegistry.length);
        expect(TOTAL_CATEGORY_COUNT).toBe(new Set(mapRegistry.map((m) => m.category)).size);
        const ids = new Set<string>();
        for (const map of mapRegistry) {
            expect(map.id).toBeTruthy();
            expect(ids.has(map.id)).toBe(false);
            ids.add(map.id);
            expect(map.sourceUrl).toMatch(/^https:\/\/data\.ibb\.gov\.tr\//);
        }
    });
});

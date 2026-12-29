import {describe, expect, it} from 'vitest';
import {IstanbulAPI} from 'istanbul-open-data-js';
import {adaptDatastorePayload} from './mapDataAdapter.ts';

describe('istanbul-open-data-js SDK integration', () => {
    it('fetches and adapts CKAN datastore payload via IstanbulAPI with mocked fetch', async () => {
        const api = new IstanbulAPI({
            browserTransport: 'fetch',
            fetch: async () =>
                new Response(
                    JSON.stringify({
                        success: true,
                        result: {
                            total: 1,
                            records: [
                                {
                                    _id: 1,
                                    PARK_NAME: 'Karaköy Katlı Otoparkı',
                                    COUNTY_NAME: 'BEYOĞLU',
                                    LATITUDE: 41.0226,
                                    LONGITUDE: 28.976,
                                },
                            ],
                        },
                    }),
                    {status: 200, headers: {'content-type': 'application/json'}},
                ),
        });

        const page = await api.ckan.searchDatastore('f4f56e58-5210-4f17-b852-effe356a890c', {limit: 10});
        const points = adaptDatastorePayload(page, {
            prefix: 'ispark',
            titleKeys: ['PARK_NAME'],
            fallbackTitle: 'İSPARK',
            districtKeys: ['COUNTY_NAME'],
        });

        expect(points).toHaveLength(1);
        expect(points[0].title).toBe('Karaköy Katlı Otoparkı');
        expect(points[0].latitude).toBeCloseTo(41.0226, 4);
        expect(points[0].longitude).toBeCloseTo(28.976, 4);
    });
});

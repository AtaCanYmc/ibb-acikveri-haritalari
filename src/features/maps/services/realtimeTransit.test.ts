import {describe, expect, it} from 'vitest';
import {rankNearbyMobilityPoints} from './realtimeTransit.ts';
import type {MapPoint} from '../types/mapData.ts';

describe('realtimeTransit helpers', () => {
    it('ranks nearby Istanbul mobility points by distance from user', () => {
        const points: MapPoint[] = [
            {id: 'far', type: 'ispark', title: 'Kartal İSPARK', latitude: 40.889, longitude: 29.185, detailLines: []},
            {id: 'near', type: 'ispark', title: 'Taksim İSPARK', latitude: 41.037, longitude: 28.985, detailLines: []},
        ];
        const ranked = rankNearbyMobilityPoints(points, 41.0369, 28.985, 5);
        expect(ranked[0].id).toBe('near');
        expect(ranked[0].distanceMeters).toBeLessThan(ranked[1].distanceMeters);
    });
});

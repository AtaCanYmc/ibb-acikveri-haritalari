import {haversineDistanceKm} from '../utils/geospatial.ts';
import {loadIsparkParkings, loadIstanbulkartCenters} from './mapDataLoaders.ts';
import type {MapPoint} from '../types/mapData.ts';

export interface NearbyMobilityPoint {
    id: string;
    name: string;
    district?: string;
    badge?: string;
    distanceMeters: number;
    latitude: number;
    longitude: number;
}

export const rankNearbyMobilityPoints = (
    points: MapPoint[],
    latitude: number,
    longitude: number,
    limit: number,
): NearbyMobilityPoint[] => {
    return points
        .map((point) => {
            const distKm = haversineDistanceKm(
                {latitude, longitude},
                {latitude: point.latitude, longitude: point.longitude},
            );
            return {
                id: point.id,
                name: point.title,
                district: point.district,
                badge: point.badge,
                distanceMeters: Math.round((distKm ?? 0) * 1000),
                latitude: point.latitude,
                longitude: point.longitude,
            };
        })
        .sort((a, b) => a.distanceMeters - b.distanceMeters)
        .slice(0, limit);
};

export const fetchNearbyIsparkParkings = async (
    latitude: number,
    longitude: number,
    limit = 8,
): Promise<NearbyMobilityPoint[]> => {
    const parkings = await loadIsparkParkings();
    return rankNearbyMobilityPoints(parkings, latitude, longitude, limit);
};

export const fetchNearbyIstanbulkartCenters = async (
    latitude: number,
    longitude: number,
    limit = 8,
): Promise<NearbyMobilityPoint[]> => {
    const centers = await loadIstanbulkartCenters();
    return rankNearbyMobilityPoints(centers, latitude, longitude, limit);
};

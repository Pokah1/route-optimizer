import type { Point } from "../types";

function toRad(value: number): number {
  return (value * Math.PI) / 180;
}

// 🌍 Real World distance
export function getDistance(a: Point, b: Point): number {
    const R = 6371; // Earth radius in km

    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);

    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);

    const x =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1) *
        Math.cos(lat2) *
        Math.sin(dLng / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));

    return R * c;
}

// 🚚 ETA estimation (40km/h average)
export function estimateTime(distanceKm: number): number {
  return distanceKm / 40;
}
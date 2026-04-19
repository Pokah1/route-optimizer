import type { Point } from "../types";

// Simple distance 
function getDistance(a: Point, b: Point): number {
  return Math.sqrt(
    (a.lat - b.lat) ** 2 + (a.lng - b.lng) ** 2
  );
}

export function optimizeRoute(points: Point[]): Point[] {
    if (points.length <= 2) return points;

    const visited : Point[] = [];
    const remaining = [...points];
    
    // Start from first point
  let current = remaining.shift()!;
  visited.push(current);

  while (remaining.length > 0) {
    let nearestIndex = 0;
    let shortestDistance = getDistance(current, remaining[0]);

    for (let i = 1; i < remaining.length; i++){
        const dist = getDistance(current, remaining[i]);

        if (dist < shortestDistance) {
            shortestDistance = dist;
            nearestIndex = i;
        }
    }
    current = remaining.splice(nearestIndex, 1)[0];
    visited.push(current);
  }

  return visited;
}

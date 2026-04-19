import type { Point } from "../types";
import { getDistance } from "./math";

//Priority sorting
export function sortByPriority(points: Point[]): Point[] {
    const weight = {
        "high": 0,
        "medium": 1,
        "low": 2
    };

    return [...points].sort(
    (a, b) => weight[a.priority] - weight[b.priority]
  );
}

// Nearest Neighbor TSP heuristic
export function optimizeRoute(points: Point[]): Point[] {
  if (points.length < 2) return points;

  const remaining = [...points];
  const visited: Point[] = [];

  const first = remaining.shift();
  if (!first) return points;

  let current = first;
  visited.push(current);

  while (remaining.length > 0) {
    let nearestIndex = 0;
    let shortest = getDistance(current, remaining[0]);

    for (let i = 1; i < remaining.length; i++) {
      const dist = getDistance(current, remaining[i]);

      if (dist < shortest) {
        shortest = dist;
        nearestIndex = i;
      }
    }

    current = remaining.splice(nearestIndex, 1)[0];
    visited.push(current);
  }

  return visited;
}
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMapEvents,
  Popup,
} from "react-leaflet";
import { useState } from "react";
import type { Point } from "../types";
import { optimizeRoute } from "../utils/routeOptimizer";

import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet default marker issue
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ----------------------------
// Types
// ----------------------------
type LocationMarkerProps = {
  onAddPoint: (point: Omit<Point, "id">) => void;
};

// ----------------------------
// Map click handler
// ----------------------------
function LocationMarker({ onAddPoint }: LocationMarkerProps) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onAddPoint({ lat, lng });
    },
  });

  return null;
}

// ----------------------------
// Main Component
// ----------------------------
export default function MapView() {
  const [points, setPoints] = useState<Point[]>([]);
  const [optimizedPoints, setOptimizedPoints] = useState<Point[] | null>(null);

  // Add new point
  const handleAddPoint = (point: Omit<Point, "id">) => {
    const newPoint: Point = {
      id: Date.now(),
      ...point,
    };

    setPoints((prev) => [...prev, newPoint]);

    // Reset optimization when new point is added
    setOptimizedPoints(null);
  };

  // Optimize route
  const handleOptimize = () => {
    if (points.length < 2) return;

    const optimized = optimizeRoute(points);
    setOptimizedPoints(optimized);
  };

  // Active route (optimized or original)
  const activeRoute = optimizedPoints ?? points;

  // Convert to polyline format
  const routePositions: [number, number][] = activeRoute.map((p) => [
    p.lat,
    p.lng,
  ]);

  return (
    <MapContainer
      center={[6.5244, 3.3792]} // Lagos
      zoom={13}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <LocationMarker onAddPoint={handleAddPoint} />

      {/* Markers (match active route order) */}
      {activeRoute.map((point, index) => (
        <Marker key={point.id} position={[point.lat, point.lng]}>
          <Popup>Stop {index + 1}</Popup>
        </Marker>
      ))}

      {/* Route line */}
      {routePositions.length > 1 && (
        <Polyline positions={routePositions} />
      )}

      {/* Optimize Button */}
      <button
        onClick={handleOptimize}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          zIndex: 1000,
          padding: "10px 14px",
          background: "black",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Optimize Route
      </button>
      <button
  onClick={() => {
    setPoints([]);
    setOptimizedPoints(null);
  }}
  style={{
    position: "absolute",
    top: 60,
    left: 20,
    zIndex: 1000,
    padding: "10px",
  }}
>
  Clear
</button>
    </MapContainer>
  );
}
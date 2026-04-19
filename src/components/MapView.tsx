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
import {
  optimizeRoute,
  sortByPriority,
} from "../utils/routeOptimizer";
import Dashboard from "./Dashboard";

import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function LocationMarker({ onAdd }: any) {
  useMapEvents({
    click(e) {
      onAdd({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });

  return null;
}

export default function MapView() {
  const [points, setPoints] = useState<Point[]>([]);
  const [optimized, setOptimized] = useState<Point[] | null>(null);

  const handleAdd = (p: Omit<Point, "id" | "priority">) => {
    const newPoint: Point = {
      id: Date.now(),
      priority: "medium",
      ...p,
    };

    setPoints((prev) => [...prev, newPoint]);
    setOptimized(null);
  };

  const handleOptimize = () => {
    const prioritized = sortByPriority(points);
    const result = optimizeRoute(prioritized);
    setOptimized(result);
  };

  const route = optimized ?? points;

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* MAP */}
      <div style={{ flex: 3 }}>
        <MapContainer
          center={[6.5244, 3.3792]}
          zoom={13}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          <LocationMarker onAdd={handleAdd} />

          {route.map((p, i) => (
            <Marker key={p.id} position={[p.lat, p.lng]}>
              <Popup>
                Stop {i + 1} <br />
                Priority: {p.priority}
              </Popup>
            </Marker>
          ))}

          <Polyline
            positions={route.map((p) => [p.lat, p.lng])}
          />
        </MapContainer>
      </div>

      {/* DASHBOARD */}
      <div style={{ flex: 1 }}>
        <Dashboard
          route={route}
          onOptimize={handleOptimize}
          onClear={() => {
            setPoints([]);
            setOptimized(null);
          }}
        />
      </div>
    </div>
  );
}
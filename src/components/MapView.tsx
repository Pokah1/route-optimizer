import { MapContainer, TileLayer, Marker, Polyline, useMapEvents, Popup } from "react-leaflet";
import { useState } from "react";
import type { Point } from "../types";

import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Fix Leaflet marker issue
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// Props type
type LocationMarkerProps = {
  onAddPoint: (point: Omit<Point, "id">) => void;
};

function LocationMarker({ onAddPoint }: LocationMarkerProps) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onAddPoint({ lat, lng });
    },
  });

  return null;
}

export default function MapView() {
  const [points, setPoints] = useState<Point[]>([]);

  const handleAddPoint = (point: Omit<Point, "id">) => {
    const newPoint: Point = {
      id: Date.now(),
      ...point,
    };

    setPoints((prev) => [...prev, newPoint]);
  };

  // Convert points -> polyline positions
  const routePositions: [number, number][] = points.map((p) => [
    p.lat,
    p.lng,
  ]);

  return (
    <MapContainer
      center={[6.5244, 3.3792]} // Lagos
      zoom={13}
      style={{ height: "100vh", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <LocationMarker onAddPoint={handleAddPoint} />

      {points.map((point, index) => (
        <Marker key={point.id} position={[point.lat, point.lng]}>
          <Popup>Stop {index + 1}</Popup>
        </Marker>
      ))}

      {routePositions.length > 1 && (
        <Polyline positions={routePositions}/>
      )}
    </MapContainer>
  );
}
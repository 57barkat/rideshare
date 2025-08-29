 import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import type { LatLngExpression, LeafletMouseEvent } from "leaflet";
import "leaflet/dist/leaflet.css";

interface Props {
  setLocation: (lat: number, lng: number) => void;
}

const LocationMarker: React.FC<Props> = ({ setLocation }) => {
  const [position, setPosition] = useState<LatLngExpression | null>(null);

  useMapEvents({
    click(e: LeafletMouseEvent) {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      setPosition([lat, lng]);
      setLocation(lat, lng);
    },
  });

  return position ? <Marker position={position}></Marker> : null;
};

const MapSelector: React.FC<Props> = ({ setLocation }) => {
  const center: LatLngExpression = [40.7128, -74.006];

  return (
    <MapContainer center={center} zoom={13} style={{ height: "300px" }}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      <LocationMarker setLocation={setLocation} />
    </MapContainer>
  );
};

export default MapSelector;

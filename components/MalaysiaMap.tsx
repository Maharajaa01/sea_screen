"use client"

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import type { LatLngExpression } from "leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

const icon = new L.Icon({
  iconUrl: "/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
})

export default function MalaysiaMap() {
  const malaysiaCenter: LatLngExpression = [4.2105, 101.9758]

  return (
    <MapContainer
      center={malaysiaCenter}
      zoom={6}
      scrollWheelZoom={true}
      className="h-[600px] w-full z-10 rounded-xl overflow-hidden"
    >
      {/* CHANGE MAP STYLE HERE */}
      <TileLayer
        url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
        attribution='&copy; Stadia Maps, &copy; OpenMapTiles &copy; OpenStreetMap contributors'
      />

      <Marker position={[3.1390, 101.6869] as LatLngExpression} icon={icon}>
        <Popup>Kuala Lumpur — Cityscape & skyline.</Popup>
      </Marker>
    </MapContainer>
  )
}

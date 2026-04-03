"use client";

// ============================================================
// LeafletMapInner — the actual Leaflet component
// Only rendered client-side (imported via dynamic() in LeadMap.tsx)
//
// Tiles: OpenStreetMap (free, no API key required for development)
// In production, consider Google Maps tiles or Mapbox for
// better styling — both require API keys.
//
// For clustering: add react-leaflet-cluster for dense pin areas.
// ============================================================

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { Icon } from "leaflet";
import Link from "next/link";
import type { Lead } from "@/types";

// Fix Leaflet's default icon path issue with Next.js webpack
const markerIcon = new Icon({
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

// Color-coded marker based on rating
function getMarkerColor(rating: number): string {
  if (rating >= 4.5) return "green";
  if (rating >= 4.0) return "blue";
  if (rating >= 3.5) return "orange";
  return "red";
}

interface Props {
  leads: Lead[];
}

export default function LeafletMapInner({ leads }: Props) {
  // Center map on centroid of all leads
  const center =
    leads.length > 0
      ? ([
          leads.reduce((s, l) => s + l.lat, 0) / leads.length,
          leads.reduce((s, l) => s + l.lng, 0) / leads.length,
        ] as [number, number])
      : ([39.5, -98.35] as [number, number]); // US center fallback

  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 h-[500px]">
      <MapContainer
        center={center}
        zoom={leads.length === 1 ? 13 : 5}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom
      >
        {/* OpenStreetMap tile layer — free, no API key */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {leads.map((lead) => (
          <Marker
            key={lead.id}
            position={[lead.lat, lead.lng]}
            icon={markerIcon}
          >
            <Popup maxWidth={240}>
              <div className="p-1">
                <div className="font-bold text-slate-900 text-sm mb-1">
                  {lead.name}
                </div>
                <div className="text-xs text-slate-600 mb-1">
                  📍 {lead.city}, {lead.state}
                </div>
                <div className="text-xs text-slate-600 mb-1">
                  📞{" "}
                  <a
                    href={`tel:${lead.phone}`}
                    className="text-indigo-600 hover:underline"
                  >
                    {lead.phone}
                  </a>
                </div>
                <div className="text-xs text-amber-600 mb-2">
                  ★ {lead.rating} · {lead.reviewCount} reviews
                </div>
                <Link
                  href={`/leads/${lead.id}`}
                  className="inline-block bg-indigo-600 text-white text-xs px-3 py-1.5 rounded-md hover:bg-indigo-700 font-medium"
                >
                  View Details →
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

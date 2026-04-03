"use client";

import dynamic from "next/dynamic";
import { useLeadStore } from "@/store/useLeadStore";

// ============================================================
// React Leaflet is imported dynamically with SSR disabled.
// This is required because Leaflet uses browser-only APIs
// (window, document) that break during Next.js server rendering.
// ============================================================

const LeafletMap = dynamic(() => import("./LeafletMapInner"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] bg-slate-100 rounded-xl flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-2" />
        <p className="text-slate-400 text-sm">Loading map...</p>
      </div>
    </div>
  ),
});

export function LeadMap() {
  const { filteredLeads } = useLeadStore();
  return <LeafletMap leads={filteredLeads} />;
}

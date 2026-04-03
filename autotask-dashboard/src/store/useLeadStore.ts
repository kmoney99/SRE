"use client";

import { create } from "zustand";
import type { Lead, SearchParams } from "@/types";
import { mockLeads } from "@/lib/mock-data";

interface LeadStore {
  // State
  leads: Lead[];
  filteredLeads: Lead[];
  selectedLeadId: string | null;
  searchParams: SearchParams;
  viewMode: "table" | "map";
  isSearching: boolean;

  // Actions
  setLeads: (leads: Lead[]) => void;
  setFilteredLeads: (leads: Lead[]) => void;
  selectLead: (id: string | null) => void;
  setSearchParams: (params: Partial<SearchParams>) => void;
  toggleView: () => void;
  setIsSearching: (v: boolean) => void;
  runSearch: () => void;
}

export const useLeadStore = create<LeadStore>((set, get) => ({
  leads: mockLeads,
  filteredLeads: mockLeads,
  selectedLeadId: null,
  searchParams: {
    query: "HVAC",
    city: "",
    state: "",
    zip: "",
    radius: 16093,
  },
  viewMode: "table",
  isSearching: false,

  setLeads: (leads) => set({ leads }),
  setFilteredLeads: (filteredLeads) => set({ filteredLeads }),
  selectLead: (id) => set({ selectedLeadId: id }),
  setSearchParams: (params) =>
    set((s) => ({ searchParams: { ...s.searchParams, ...params } })),
  toggleView: () =>
    set((s) => ({ viewMode: s.viewMode === "table" ? "map" : "table" })),
  setIsSearching: (v) => set({ isSearching: v }),

  runSearch: () => {
    const { searchParams, leads } = get();
    set({ isSearching: true });

    // --------------------------------------------------------
    // MOCK SEARCH: filter in-memory by state/city/zip
    // --------------------------------------------------------
    // PRODUCTION REPLACEMENT:
    //   const res = await fetch(`/api/places/search?` + new URLSearchParams({
    //     query: `${searchParams.query} in ${searchParams.city}, ${searchParams.state}`,
    //   }));
    //   const data = await res.json();
    //   set({ filteredLeads: data.leads, isSearching: false });
    // --------------------------------------------------------

    setTimeout(() => {
      let results = [...leads];
      if (searchParams.state) {
        results = results.filter(
          (l) => l.state.toLowerCase() === searchParams.state.toLowerCase()
        );
      }
      if (searchParams.city) {
        results = results.filter((l) =>
          l.city.toLowerCase().includes(searchParams.city.toLowerCase())
        );
      }
      if (searchParams.zip) {
        results = results.filter((l) => l.zip.startsWith(searchParams.zip));
      }
      set({ filteredLeads: results, isSearching: false });
    }, 600); // Simulate API latency
  },
}));

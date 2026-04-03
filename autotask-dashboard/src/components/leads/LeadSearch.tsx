"use client";

import { Search, MapPin, RotateCcw } from "lucide-react";
import { useLeadStore } from "@/store/useLeadStore";
import { US_STATES } from "@/lib/mock-data";

export function LeadSearch() {
  const { searchParams, setSearchParams, runSearch, isSearching } =
    useLeadStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runSearch();
  };

  const handleReset = () => {
    setSearchParams({ city: "", state: "", zip: "", radius: 16093, query: "HVAC" });
    runSearch();
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 bg-indigo-50 rounded-lg flex items-center justify-center">
          <Search size={15} className="text-indigo-600" />
        </div>
        <div>
          <h3 className="font-semibold text-slate-900 text-sm">
            Search HVAC Leads
          </h3>
          <p className="text-xs text-slate-500">
            Filter by location or search by keyword
          </p>
        </div>
      </div>

      {/* API note */}
      <div className="mb-4 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 text-xs text-blue-700">
        <strong>Production:</strong> Replace mock data with Google Places Text
        Search API. Each search returns real place_ids used to fetch verified
        reviews. See{" "}
        <code className="bg-blue-100 px-1 rounded">
          src/lib/google-places.ts
        </code>
        .
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Query type */}
        <div>
          <label className="block text-xs font-medium text-slate-600 mb-1">
            Search Type
          </label>
          <div className="flex gap-2">
            {["HVAC", "HVAC Contractor"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => setSearchParams({ query: q })}
                className={`flex-1 py-2 px-3 text-sm rounded-lg border font-medium transition-all ${
                  searchParams.query === q
                    ? "bg-indigo-600 border-indigo-600 text-white"
                    : "border-slate-200 text-slate-600 hover:border-indigo-300"
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* State */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              State
            </label>
            <select
              value={searchParams.state}
              onChange={(e) => setSearchParams({ state: e.target.value })}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value="">All States</option>
              {US_STATES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          {/* City */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              City
            </label>
            <input
              type="text"
              placeholder="e.g. Austin"
              value={searchParams.city}
              onChange={(e) => setSearchParams({ city: e.target.value })}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* ZIP */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              ZIP Code
            </label>
            <input
              type="text"
              placeholder="e.g. 78701"
              value={searchParams.zip}
              onChange={(e) => setSearchParams({ zip: e.target.value })}
              maxLength={5}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          {/* Radius */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Radius
            </label>
            <select
              value={searchParams.radius}
              onChange={(e) =>
                setSearchParams({ radius: Number(e.target.value) })
              }
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent bg-white"
            >
              <option value={8046}>5 miles</option>
              <option value={16093}>10 miles</option>
              <option value={32187}>20 miles</option>
              <option value={80467}>50 miles</option>
              <option value={160934}>100 miles</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            disabled={isSearching}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white py-2.5 px-4 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2"
          >
            {isSearching ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Searching...
              </>
            ) : (
              <>
                <Search size={15} />
                Search
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="p-2.5 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500 transition-colors"
            title="Reset filters"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </form>

      {/* Location note */}
      <div className="mt-3 flex items-start gap-2 text-xs text-slate-400">
        <MapPin size={12} className="mt-0.5 flex-shrink-0" />
        <span>
          ZIP-based radius search requires geocoding the ZIP to lat/lng first
          (Geocoding API).
        </span>
      </div>
    </div>
  );
}

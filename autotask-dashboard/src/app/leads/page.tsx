"use client";

import { Map, List } from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { LeadSearch } from "@/components/leads/LeadSearch";
import { LeadTable } from "@/components/leads/LeadTable";
import { LeadMap } from "@/components/leads/LeadMap";
import { useLeadStore } from "@/store/useLeadStore";
import { cn } from "@/lib/utils";

export default function LeadsPage() {
  const { viewMode, toggleView, filteredLeads, isSearching } = useLeadStore();

  return (
    <div>
      <TopBar
        title="Lead Generator"
        subtitle="Find HVAC businesses and add them to your call queue"
        actions={
          <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => viewMode === "map" && toggleView()}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                viewMode === "table"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <List size={14} />
              Table
            </button>
            <button
              onClick={() => viewMode === "table" && toggleView()}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                viewMode === "map"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Map size={14} />
              Map
            </button>
          </div>
        }
      />

      <div className="p-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Search sidebar */}
          <div className="lg:col-span-1">
            <LeadSearch />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {viewMode === "table" ? <LeadTable /> : <LeadMap />}
          </div>
        </div>
      </div>
    </div>
  );
}

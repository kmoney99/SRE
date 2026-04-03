"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Star,
  Phone,
  MapPin,
  ExternalLink,
  Plus,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { useLeadStore } from "@/store/useLeadStore";
import { useCallerStore } from "@/store/useCallerStore";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";

type SortKey = "name" | "rating" | "reviewCount" | "city";
type SortDir = "asc" | "desc";

export function LeadTable() {
  const { filteredLeads, isSearching } = useLeadStore();
  const { addToQueue, queue } = useCallerStore();
  const [sortKey, setSortKey] = useState<SortKey>("rating");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  const sorted = [...filteredLeads].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    const mult = sortDir === "asc" ? 1 : -1;
    if (typeof aVal === "string" && typeof bVal === "string") {
      return aVal.localeCompare(bVal) * mult;
    }
    return (Number(aVal) - Number(bVal)) * mult;
  });

  const SortIcon = ({ col }: { col: SortKey }) =>
    sortKey === col ? (
      sortDir === "asc" ? (
        <ChevronUp size={12} />
      ) : (
        <ChevronDown size={12} />
      )
    ) : (
      <ChevronDown size={12} className="opacity-30" />
    );

  if (isSearching) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-12 text-center">
        <div className="w-8 h-8 border-3 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto mb-3" />
        <p className="text-slate-500 text-sm">Searching for HVAC leads...</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-900">
          {sorted.length} leads found
        </span>
        <span className="text-xs text-slate-400">
          Click a lead to view details & fetch reviews
        </span>
      </div>

      {sorted.length === 0 ? (
        <div className="p-12 text-center">
          <MapPin size={32} className="text-slate-300 mx-auto mb-2" />
          <p className="text-slate-500 text-sm">
            No leads match your filters. Try adjusting the search.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th
                  className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                  onClick={() => handleSort("name")}
                >
                  <div className="flex items-center gap-1">
                    Business <SortIcon col="name" />
                  </div>
                </th>
                <th
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                  onClick={() => handleSort("city")}
                >
                  <div className="flex items-center gap-1">
                    Location <SortIcon col="city" />
                  </div>
                </th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Phone
                </th>
                <th
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                  onClick={() => handleSort("rating")}
                >
                  <div className="flex items-center gap-1">
                    Rating <SortIcon col="rating" />
                  </div>
                </th>
                <th
                  className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide cursor-pointer hover:text-slate-700 select-none"
                  onClick={() => handleSort("reviewCount")}
                >
                  <div className="flex items-center gap-1">
                    Reviews <SortIcon col="reviewCount" />
                  </div>
                </th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sorted.map((lead) => (
                <LeadRow
                  key={lead.id}
                  lead={lead}
                  inQueue={!!queue.find((l) => l.id === lead.id)}
                  onAddToQueue={() => addToQueue(lead)}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function LeadRow({
  lead,
  inQueue,
  onAddToQueue,
}: {
  lead: Lead;
  inQueue: boolean;
  onAddToQueue: () => void;
}) {
  const ratingColor =
    lead.rating >= 4.5
      ? "text-emerald-600"
      : lead.rating >= 4.0
      ? "text-amber-600"
      : "text-red-500";

  return (
    <tr className="hover:bg-slate-50 transition-colors group">
      {/* Name */}
      <td className="px-5 py-3.5">
        <Link
          href={`/leads/${lead.id}`}
          className="font-medium text-indigo-600 hover:text-indigo-800 hover:underline"
        >
          {lead.name}
        </Link>
        {lead.website && (
          <a
            href={lead.website}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 text-slate-300 hover:text-slate-500"
          >
            <ExternalLink size={11} className="inline" />
          </a>
        )}
      </td>

      {/* Location */}
      <td className="px-4 py-3.5 text-slate-600">
        <div>{lead.city}</div>
        <div className="text-xs text-slate-400">{lead.state}</div>
      </td>

      {/* Phone */}
      <td className="px-4 py-3.5">
        <a
          href={`tel:${lead.phone}`}
          className="text-slate-700 hover:text-indigo-600 flex items-center gap-1 font-mono text-xs"
        >
          <Phone size={11} className="flex-shrink-0" />
          {lead.phone}
        </a>
      </td>

      {/* Rating */}
      <td className="px-4 py-3.5">
        <div className={cn("flex items-center gap-1 font-semibold", ratingColor)}>
          <Star size={12} fill="currentColor" />
          {lead.rating}
        </div>
      </td>

      {/* Review count */}
      <td className="px-4 py-3.5 text-slate-600">
        {lead.reviewCount.toLocaleString()}
      </td>

      {/* Actions */}
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Link
            href={`/leads/${lead.id}`}
            className="text-xs px-3 py-1.5 rounded-md bg-indigo-50 text-indigo-600 hover:bg-indigo-100 font-medium transition-colors"
          >
            Details
          </Link>
          <button
            onClick={onAddToQueue}
            disabled={inQueue}
            title={inQueue ? "Already in queue" : "Add to call queue"}
            className={cn(
              "p-1.5 rounded-md transition-colors",
              inQueue
                ? "text-emerald-500 bg-emerald-50 cursor-default"
                : "text-slate-400 hover:text-indigo-600 hover:bg-indigo-50"
            )}
          >
            <Plus size={14} />
          </button>
        </div>
      </td>
    </tr>
  );
}

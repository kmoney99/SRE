"use client";

import { useState } from "react";
import { Phone, Star, MapPin, ChevronRight, Trash2 } from "lucide-react";
import { useCallerStore } from "@/store/useCallerStore";
import { useReviewStore } from "@/store/useReviewStore";
import { sortByPriority, getPriorityLabel } from "@/lib/priority-scorer";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";

interface CallQueueProps {
  onStartCall: (lead: Lead) => void;
}

export function CallQueue({ onStartCall }: CallQueueProps) {
  const { queue, removeFromQueue } = useCallerStore();
  const { reviews } = useReviewStore();
  const [hovered, setHovered] = useState<string | null>(null);

  // Sort queue by computed priority score
  const sortedQueue = sortByPriority(queue, reviews);

  if (sortedQueue.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12 text-center px-6">
        <div className="w-14 h-14 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
          <Phone size={22} className="text-indigo-400" />
        </div>
        <h3 className="text-slate-700 font-semibold mb-1">Queue is empty</h3>
        <p className="text-slate-400 text-sm">
          Go to{" "}
          <a href="/leads" className="text-indigo-600 hover:underline">
            Lead Generator
          </a>{" "}
          to add HVAC businesses to your call queue.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full scrollbar-thin">
      <div className="p-3 space-y-2">
        {sortedQueue.map((lead, index) => {
          const score = lead.priorityScore ?? 0;
          const { label: priorityLabel, color: priorityColor } =
            getPriorityLabel(score);
          const leadReviews = reviews[lead.placeId];

          return (
            <div
              key={lead.id}
              onMouseEnter={() => setHovered(lead.id)}
              onMouseLeave={() => setHovered(null)}
              className={cn(
                "group rounded-xl border transition-all cursor-pointer",
                hovered === lead.id
                  ? "border-indigo-300 bg-indigo-50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-indigo-200"
              )}
            >
              {/* Queue number + priority */}
              <div className="flex items-start gap-3 p-3">
                <div className="flex-shrink-0 w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-1">
                    <h4 className="font-semibold text-sm text-slate-900 truncate">
                      {lead.name}
                    </h4>
                    <span
                      className={cn(
                        "priority-badge flex-shrink-0 text-xs",
                        priorityColor
                      )}
                    >
                      {priorityLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-1">
                    <div className="flex items-center gap-1 text-xs text-amber-600">
                      <Star size={10} fill="currentColor" />
                      {lead.rating}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-slate-400">
                      <MapPin size={10} />
                      {lead.city}, {lead.state}
                    </div>
                  </div>

                  {/* Review status */}
                  <div className="mt-1.5 flex items-center gap-2">
                    {leadReviews === undefined && (
                      <span className="text-xs text-slate-300">
                        No reviews fetched
                      </span>
                    )}
                    {leadReviews !== undefined && leadReviews.length === 0 && (
                      <span className="text-xs text-slate-400">
                        0 reviews found
                      </span>
                    )}
                    {leadReviews && leadReviews.length > 0 && (
                      <span className="text-xs text-emerald-600 font-medium">
                        ✓ {leadReviews.length} reviews loaded
                      </span>
                    )}
                    <span className="text-xs text-slate-300">
                      Score: {score}
                    </span>
                  </div>

                  {/* Phone */}
                  <div className="mt-1 text-xs text-slate-500 font-mono">
                    {lead.phone}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-1 items-end">
                  <button
                    onClick={() => onStartCall(lead)}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <Phone size={11} />
                    Call
                    <ChevronRight size={10} />
                  </button>
                  <button
                    onClick={() => removeFromQueue(lead.id)}
                    className="p-1 text-slate-300 hover:text-red-500 transition-colors"
                    title="Remove from queue"
                  >
                    <Trash2 size={11} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

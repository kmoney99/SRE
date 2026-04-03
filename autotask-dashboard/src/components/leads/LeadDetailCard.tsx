"use client";

import Link from "next/link";
import {
  Phone,
  MapPin,
  Star,
  Globe,
  ArrowLeft,
  Plus,
  ChevronRight,
} from "lucide-react";
import { ReviewFetcher } from "@/components/reviews/ReviewFetcher";
import { useCallerStore } from "@/store/useCallerStore";
import { useReviewStore } from "@/store/useReviewStore";
import { computePriorityScore, getPriorityLabel } from "@/lib/priority-scorer";
import type { Lead } from "@/types";
import { cn } from "@/lib/utils";

interface LeadDetailCardProps {
  lead: Lead;
}

export function LeadDetailCard({ lead }: LeadDetailCardProps) {
  const { addToQueue, queue } = useCallerStore();
  const { reviews } = useReviewStore();
  const inQueue = !!queue.find((l) => l.id === lead.id);
  const leadReviews = reviews[lead.placeId] ?? [];
  const priorityScore = computePriorityScore(lead, leadReviews);
  const { label: priorityLabel, color: priorityColor } =
    getPriorityLabel(priorityScore);

  const ratingColor =
    lead.rating >= 4.5
      ? "text-emerald-600"
      : lead.rating >= 4.0
      ? "text-amber-600"
      : "text-red-500";

  return (
    <div className="space-y-6">
      {/* Back link */}
      <Link
        href="/leads"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-700 transition-colors"
      >
        <ArrowLeft size={14} />
        Back to leads
      </Link>

      {/* Business card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-slate-900">{lead.name}</h1>
            <div className="flex items-center gap-2 mt-1">
              <div
                className={cn(
                  "priority-badge text-xs",
                  priorityColor
                )}
              >
                {priorityLabel} Priority
              </div>
              <span className="text-xs text-slate-400">
                Score: {priorityScore}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!inQueue ? (
              <button
                onClick={() => addToQueue(lead)}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <Plus size={14} />
                Add to Queue
              </button>
            ) : (
              <Link
                href="/caller"
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                <Phone size={14} />
                Call Now
                <ChevronRight size={14} />
              </Link>
            )}
          </div>
        </div>

        {/* Business details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Phone size={14} className="text-slate-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">Phone</div>
                <a
                  href={`tel:${lead.phone}`}
                  className="text-sm font-medium text-indigo-600 hover:underline font-mono"
                >
                  {lead.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <MapPin size={14} className="text-slate-600" />
              </div>
              <div>
                <div className="text-xs text-slate-500">Address</div>
                <div className="text-sm font-medium text-slate-700">
                  {lead.address}
                </div>
                <div className="text-xs text-slate-500">
                  {lead.city}, {lead.state} {lead.zip}
                </div>
              </div>
            </div>

            {lead.website && (
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe size={14} className="text-slate-600" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Website</div>
                  <a
                    href={lead.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-indigo-600 hover:underline truncate block"
                  >
                    {lead.website.replace(/^https?:\/\//, "")}
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Rating + review count */}
          <div className="flex items-start gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex-1">
              <div className={cn("text-3xl font-bold mb-1", ratingColor)}>
                {lead.rating}
              </div>
              <div className="flex gap-0.5 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.round(lead.rating)
                        ? "text-amber-400 fill-amber-400"
                        : "text-slate-200 fill-slate-200"
                    }
                  />
                ))}
              </div>
              <div className="text-sm text-slate-500">
                {lead.reviewCount.toLocaleString()} reviews
              </div>
              <div className="text-xs text-slate-400 mt-1">
                Place ID: <code className="bg-slate-100 px-1 rounded text-xs">{lead.placeId}</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews section */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <ReviewFetcher placeId={lead.placeId} />
      </div>
    </div>
  );
}

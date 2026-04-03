"use client";

import { Star, RefreshCw, AlertCircle, Shield } from "lucide-react";
import { useReviewStore } from "@/store/useReviewStore";
import { cn } from "@/lib/utils";
import type { Review } from "@/types";

interface ReviewFetcherProps {
  placeId: string;
  compact?: boolean;
}

export function ReviewFetcher({ placeId, compact = false }: ReviewFetcherProps) {
  const { reviews, loading, errors, fetchedAt, fetchReviews } =
    useReviewStore();

  const leadReviews = reviews[placeId] ?? null;
  const isLoading = loading[placeId] ?? false;
  const error = errors[placeId];
  const lastFetch = fetchedAt[placeId];
  const hasReviews = leadReviews !== null;

  return (
    <div className="space-y-3">
      {/* Header + fetch button */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h4 className={cn("font-semibold text-slate-900", compact ? "text-sm" : "text-base")}>
            Google Reviews
          </h4>
          {hasReviews && leadReviews.length > 0 && (
            <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
              {leadReviews.length} loaded
            </span>
          )}
        </div>
        <button
          onClick={() => fetchReviews(placeId)}
          disabled={isLoading}
          className={cn(
            "flex items-center gap-1.5 text-sm font-medium px-3 py-1.5 rounded-lg transition-all",
            isLoading
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95"
          )}
        >
          <RefreshCw size={13} className={isLoading ? "animate-spin" : ""} />
          {isLoading
            ? "Fetching..."
            : hasReviews
            ? "Refresh"
            : "Fetch from Google"}
        </button>
      </div>

      {/* Real data badge */}
      {!compact && (
        <div className="flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 text-xs text-blue-700">
          <Shield size={12} className="mt-0.5 flex-shrink-0 text-blue-500" />
          <span>
            <strong>Real reviews only.</strong> Scripts are personalized
            exclusively from actual Google review text — nothing is fabricated.
            You can verify every quote below before using it on a call.
            {/* --------------------------------------------------------
            PRODUCTION API CALL (server-side proxy in /api/places/reviews):

            GET https://maps.googleapis.com/maps/api/place/details/json
              ?place_id={placeId}
              &fields=reviews,rating,user_ratings_total
              &key={process.env.GOOGLE_PLACES_API_KEY}

            Returns up to 5 reviews sorted by relevance.
            API key is NEVER exposed to the client.
            -------------------------------------------------------- */}
          </span>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-700">
          <AlertCircle size={12} />
          <span>{error}</span>
        </div>
      )}

      {/* Loading skeleton */}
      {isLoading && (
        <div className="space-y-3">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse bg-slate-100 rounded-lg p-4 space-y-2"
            >
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 bg-slate-200 rounded-full" />
                <div className="h-3 bg-slate-200 rounded w-24" />
                <div className="h-3 bg-slate-200 rounded w-16 ml-auto" />
              </div>
              <div className="h-3 bg-slate-200 rounded w-full" />
              <div className="h-3 bg-slate-200 rounded w-4/5" />
            </div>
          ))}
        </div>
      )}

      {/* No reviews yet */}
      {!isLoading && !hasReviews && !error && (
        <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg">
          <Star size={24} className="text-slate-300 mx-auto mb-2" />
          <p className="text-slate-400 text-sm">
            Click "Fetch from Google" to load real reviews
          </p>
          <p className="text-slate-300 text-xs mt-1">
            Reviews are used to personalize call scripts
          </p>
        </div>
      )}

      {/* Empty result */}
      {!isLoading && hasReviews && leadReviews.length === 0 && (
        <div className="text-center py-6 border border-dashed border-slate-200 rounded-lg">
          <p className="text-slate-400 text-sm">
            No reviews found for this business
          </p>
          <p className="text-slate-300 text-xs mt-1">
            Generic call script will be used (no fabricated details)
          </p>
        </div>
      )}

      {/* Reviews list */}
      {!isLoading && hasReviews && leadReviews.length > 0 && (
        <div className="space-y-3">
          {lastFetch && (
            <p className="text-xs text-slate-400">
              Last fetched:{" "}
              {new Date(lastFetch).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          )}
          {leadReviews.map((review, i) => (
            <ReviewCard key={i} review={review} compact={compact} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewCard({
  review,
  compact,
}: {
  review: Review;
  compact?: boolean;
}) {
  const hasPainSignal = /after hours|voicemail|couldn't reach|no answer|unanswered|missed call|hard to reach/i.test(
    review.text
  );

  return (
    <div
      className={cn(
        "border rounded-lg p-4 transition-colors",
        hasPainSignal
          ? "border-amber-200 bg-amber-50/50"
          : "border-slate-200 bg-white"
      )}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center text-xs font-bold text-indigo-700 flex-shrink-0">
            {review.author[0].toUpperCase()}
          </div>
          <div>
            <div className="text-sm font-medium text-slate-900">
              {review.author}
            </div>
            <div className="flex gap-0.5 mt-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={10}
                  className={
                    i < review.rating
                      ? "text-amber-400 fill-amber-400"
                      : "text-slate-200 fill-slate-200"
                  }
                />
              ))}
            </div>
          </div>
        </div>
        <span className="text-xs text-slate-400 flex-shrink-0">
          {review.relativeTime}
        </span>
      </div>

      {/* Review text */}
      <p className={cn("text-slate-700 leading-relaxed", compact ? "text-xs" : "text-sm")}>
        {review.text}
      </p>

      {/* Pain signal tag */}
      {hasPainSignal && (
        <div className="mt-2 inline-flex items-center gap-1 text-xs bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-medium">
          ⚡ Pain signal — use in script
        </div>
      )}
    </div>
  );
}

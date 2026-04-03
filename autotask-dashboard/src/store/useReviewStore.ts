"use client";

import { create } from "zustand";
import type { Review } from "@/types";
import { mockReviewsByPlaceId } from "@/lib/mock-data";

interface ReviewStore {
  // reviews keyed by placeId
  reviews: Record<string, Review[]>;
  loading: Record<string, boolean>;
  fetchedAt: Record<string, Date>;
  errors: Record<string, string>;

  // Actions
  fetchReviews: (placeId: string) => Promise<void>;
  setReviews: (placeId: string, reviews: Review[]) => void;
  clearReviews: (placeId: string) => void;
}

export const useReviewStore = create<ReviewStore>((set, get) => ({
  reviews: {},
  loading: {},
  fetchedAt: {},
  errors: {},

  setReviews: (placeId, reviews) =>
    set((s) => ({
      reviews: { ...s.reviews, [placeId]: reviews },
      fetchedAt: { ...s.fetchedAt, [placeId]: new Date() },
    })),

  clearReviews: (placeId) =>
    set((s) => {
      const { [placeId]: _, ...rest } = s.reviews;
      return { reviews: rest };
    }),

  fetchReviews: async (placeId) => {
    // Avoid re-fetching if already loaded recently (within 30 minutes)
    const { reviews, fetchedAt } = get();
    const lastFetch = fetchedAt[placeId];
    if (
      lastFetch &&
      reviews[placeId] &&
      Date.now() - lastFetch.getTime() < 30 * 60 * 1000
    ) {
      return; // Already fresh
    }

    set((s) => ({ loading: { ...s.loading, [placeId]: true }, errors: { ...s.errors, [placeId]: "" } }));

    try {
      // --------------------------------------------------------
      // PRODUCTION: Call the secure server-side proxy
      //
      //   const res = await fetch(`/api/places/reviews?placeId=${placeId}`);
      //   if (!res.ok) throw new Error(`API error: ${res.status}`);
      //   const data = await res.json();
      //   // data.reviews is an array of Review objects
      //   // mapped from Google's: author_name, rating, text, time,
      //   //   relative_time_description, profile_photo_url
      //
      // --------------------------------------------------------
      // MOCK: Simulate API call with a delay
      // --------------------------------------------------------
      await new Promise((r) => setTimeout(r, 1200)); // Simulate network

      const mockReviews = mockReviewsByPlaceId[placeId];
      if (mockReviews && mockReviews.length > 0) {
        set((s) => ({
          reviews: { ...s.reviews, [placeId]: mockReviews.slice(0, 5) },
          fetchedAt: { ...s.fetchedAt, [placeId]: new Date() },
          loading: { ...s.loading, [placeId]: false },
        }));
      } else {
        // No reviews found for this place
        set((s) => ({
          reviews: { ...s.reviews, [placeId]: [] },
          fetchedAt: { ...s.fetchedAt, [placeId]: new Date() },
          loading: { ...s.loading, [placeId]: false },
        }));
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to fetch reviews";
      set((s) => ({
        loading: { ...s.loading, [placeId]: false },
        errors: { ...s.errors, [placeId]: message },
      }));
    }
  },
}));

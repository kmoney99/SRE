// ============================================================
// AutoTask AI — Google Places Reviews Proxy
// ============================================================
//
// This server-side route handler acts as a secure proxy to the
// Google Places API. The GOOGLE_PLACES_API_KEY environment
// variable is NEVER exposed to the client (browser).
//
// Client usage: GET /api/places/reviews?placeId=ChIJ...
//
// In production:
//   1. Add GOOGLE_PLACES_API_KEY to .env.local (server-side only)
//   2. The mock return block below will be bypassed
//   3. Real Google Places API calls will execute
//
// Google Places Details endpoint:
//   GET https://maps.googleapis.com/maps/api/place/details/json
//     ?place_id={placeId}
//     &fields=name,formatted_phone_number,rating,user_ratings_total,reviews
//     &key={GOOGLE_PLACES_API_KEY}
//
// Response shape from Google:
//   {
//     result: {
//       name: string,
//       formatted_phone_number: string,
//       rating: number,
//       user_ratings_total: number,
//       reviews: [{
//         author_name: string,
//         rating: number,
//         text: string,
//         time: number,          ← Unix timestamp
//         relative_time_description: string,
//         profile_photo_url: string
//       }]
//     }
//   }
//
// Security:
//   - Restrict the API key in Google Cloud Console:
//       API restrictions → Places API only
//       Application restrictions → your server IP
//   - Never prefix with NEXT_PUBLIC_ (that would expose it to clients)
//   - Cache responses using Next.js fetch cache:
//       fetch(url, { next: { revalidate: 1800 } }) // 30 minutes
// ============================================================

import type { Review } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const placeId = searchParams.get("placeId");

  if (!placeId) {
    return Response.json(
      { error: "placeId query parameter is required" },
      { status: 400 }
    );
  }

  // ── REAL API PATH ──────────────────────────────────────────
  // Uncomment when GOOGLE_PLACES_API_KEY is set in .env.local
  // ──────────────────────────────────────────────────────────
  if (process.env.GOOGLE_PLACES_API_KEY) {
    try {
      const fields = [
        "name",
        "formatted_phone_number",
        "rating",
        "user_ratings_total",
        "reviews",
        "formatted_address",
        "website",
      ].join(",");

      const url =
        `https://maps.googleapis.com/maps/api/place/details/json` +
        `?place_id=${encodeURIComponent(placeId)}` +
        `&fields=${encodeURIComponent(fields)}` +
        `&key=${process.env.GOOGLE_PLACES_API_KEY}`;

      // Cache for 30 minutes to avoid redundant API calls
      const res = await fetch(url, { next: { revalidate: 1800 } });

      if (!res.ok) {
        throw new Error(`Google Places API responded with ${res.status}`);
      }

      const data = await res.json();

      if (data.status !== "OK") {
        // Google API error codes: ZERO_RESULTS, INVALID_REQUEST, etc.
        return Response.json(
          {
            error: `Google Places API error: ${data.status}`,
            errorMessage: data.error_message,
          },
          { status: 422 }
        );
      }

      // Map Google's schema to our Review type
      const reviews: Review[] = (data.result?.reviews ?? []).map(
        (r: {
          author_name: string;
          rating: number;
          text: string;
          time: number;
          relative_time_description: string;
          profile_photo_url?: string;
        }) => ({
          author: r.author_name,
          rating: r.rating,
          text: r.text,
          time: r.time,
          relativeTime: r.relative_time_description,
          profilePhotoUrl: r.profile_photo_url,
        })
      );

      return Response.json({ reviews, source: "google" });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unknown error fetching reviews";
      return Response.json({ error: message }, { status: 500 });
    }
  }

  // ── MOCK PATH (no API key configured) ─────────────────────
  // Returns empty reviews rather than fabricated data.
  // This enforces the "never fake reviews" rule at the API layer.
  // The client's ScriptGenerator will fall back to a generic script.
  // ──────────────────────────────────────────────────────────
  return Response.json({
    reviews: [] as Review[],
    source: "mock",
    message:
      "Add GOOGLE_PLACES_API_KEY to .env.local to fetch real Google reviews. " +
      "Until then, the Caller Workspace uses generic (non-personalized) scripts.",
  });
}

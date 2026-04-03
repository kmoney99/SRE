// ============================================================
// Google Places API Integration Guide
// ============================================================
//
// This file documents the real API calls that replace mock data.
// All calls are made SERVER-SIDE via /api/places/* routes to
// keep the API key secure (never exposed to the client).
//
// API Key: Set GOOGLE_PLACES_API_KEY in .env.local
// Required APIs to enable in Google Cloud Console:
//   - Places API (legacy)  ← used here
//   - Maps JavaScript API  ← for interactive map tiles
//
// ============================================================

// ------------------------------------------------------------
// 1. TEXT SEARCH — Find HVAC businesses by city/state/keyword
// ------------------------------------------------------------
// Use this to populate the Lead Search results table.
//
// Endpoint: GET https://maps.googleapis.com/maps/api/place/textsearch/json
// Params:
//   query     = "HVAC contractor in Austin, TX"
//   key       = GOOGLE_PLACES_API_KEY
//   pagetoken = (optional) for pagination
//
// Response fields used:
//   results[].place_id             → Lead.placeId
//   results[].name                 → Lead.name
//   results[].formatted_address    → Lead.address
//   results[].rating               → Lead.rating
//   results[].user_ratings_total   → Lead.reviewCount
//   results[].geometry.location    → { lat, lng }
//   results[].business_status      → filter out CLOSED_PERMANENTLY
//
// NOTE: formatted_phone_number is NOT returned by Text Search.
// Fetch it separately with a Place Details call (see section 3).
// ------------------------------------------------------------
export interface TextSearchParams {
  query: string;
  pagetoken?: string;
}

export function buildTextSearchUrl(params: TextSearchParams): string {
  const base = "https://maps.googleapis.com/maps/api/place/textsearch/json";
  const p = new URLSearchParams({
    query: params.query,
    key: process.env.GOOGLE_PLACES_API_KEY ?? "",
  });
  if (params.pagetoken) p.set("pagetoken", params.pagetoken);
  return `${base}?${p.toString()}`;
}

// ------------------------------------------------------------
// 2. NEARBY SEARCH — Find HVAC businesses within radius
// ------------------------------------------------------------
// Use this when the user searches by ZIP code (geocode first)
// or enables radius-based search on the map.
//
// Endpoint: GET https://maps.googleapis.com/maps/api/place/nearbysearch/json
// Params:
//   location  = "30.2672,-97.7431"  (lat,lng — geocode the ZIP first)
//   radius    = 16093               (meters, e.g. 10 miles)
//   keyword   = "HVAC"
//   key       = GOOGLE_PLACES_API_KEY
//
// To geocode a ZIP:
//   GET https://maps.googleapis.com/maps/api/geocode/json
//     ?address={zip}&key={API_KEY}
// ------------------------------------------------------------
export interface NearbySearchParams {
  lat: number;
  lng: number;
  radiusMeters: number;
  keyword?: string;
}

export function buildNearbySearchUrl(params: NearbySearchParams): string {
  const base = "https://maps.googleapis.com/maps/api/place/nearbysearch/json";
  const p = new URLSearchParams({
    location: `${params.lat},${params.lng}`,
    radius: String(params.radiusMeters),
    keyword: params.keyword ?? "HVAC",
    key: process.env.GOOGLE_PLACES_API_KEY ?? "",
  });
  return `${base}?${p.toString()}`;
}

// ------------------------------------------------------------
// 3. PLACE DETAILS — Fetch reviews, phone, website for a lead
// ------------------------------------------------------------
// This is the CORE call for script personalization.
// Called when user clicks "Fetch Latest Reviews from Google".
// Proxied server-side via /api/places/reviews to hide API key.
//
// Endpoint: GET https://maps.googleapis.com/maps/api/place/details/json
// Params:
//   place_id  = "ChIJ..." (from Text/Nearby Search result)
//   fields    = "name,formatted_phone_number,website,reviews,
//                rating,user_ratings_total,formatted_address"
//   key       = GOOGLE_PLACES_API_KEY
//
// IMPORTANT: Google Places API returns max 5 reviews per call,
// sorted by relevance. This is intentional — we display all 5
// so the caller can verify the data before using it in scripts.
//
// Response structure:
// {
//   result: {
//     name, formatted_phone_number, website, formatted_address,
//     rating, user_ratings_total,
//     reviews: [{
//       author_name, rating, text, time, relative_time_description,
//       profile_photo_url
//     }]
//   }
// }
// ------------------------------------------------------------
export interface PlaceDetailsParams {
  placeId: string;
}

export function buildPlaceDetailsUrl(params: PlaceDetailsParams): string {
  const base = "https://maps.googleapis.com/maps/api/place/details/json";
  const p = new URLSearchParams({
    place_id: params.placeId,
    fields: [
      "name",
      "formatted_phone_number",
      "website",
      "reviews",
      "rating",
      "user_ratings_total",
      "formatted_address",
    ].join(","),
    key: process.env.GOOGLE_PLACES_API_KEY ?? "",
  });
  return `${base}?${p.toString()}`;
}

// ------------------------------------------------------------
// 4. COST & RATE LIMITS
// ------------------------------------------------------------
// Text Search:    $32 / 1000 requests
// Nearby Search:  $32 / 1000 requests
// Place Details:  $17 / 1000 requests (basic fields)
//                 $20 / 1000 requests (with reviews field)
//
// Recommended: Cache Place Details responses for 24 hours in
// a database (Redis/Postgres) to avoid redundant API calls.
// The caller will often view the same lead multiple times.
//
// Rate limit: 100 QPS globally per project.
// ------------------------------------------------------------

// ------------------------------------------------------------
// 5. SECURITY
// ------------------------------------------------------------
// - NEVER put GOOGLE_PLACES_API_KEY in client-side code.
// - NEVER use NEXT_PUBLIC_ prefix for this key.
// - Restrict the key in Google Cloud Console:
//     Application restrictions: IP addresses (your server IP)
//     API restrictions: Places API only
// - All calls go through /api/places/* Next.js API routes which
//   act as a secure server-side proxy.
// ------------------------------------------------------------

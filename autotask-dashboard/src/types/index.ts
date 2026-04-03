// ============================================================
// AutoTask AI Dashboard — Core Types
// ============================================================

// ------------------------------------------------------------
// Lead — represents an HVAC business discovered via search
// ------------------------------------------------------------
// In production, these fields map directly to Google Places API responses:
//   name           → result.name
//   placeId        → result.place_id
//   phone          → result.formatted_phone_number (from Place Details)
//   address        → result.formatted_address
//   rating         → result.rating
//   reviewCount    → result.user_ratings_total
//   lat/lng        → result.geometry.location.lat / .lng
// ------------------------------------------------------------
export interface Lead {
  id: string;
  placeId: string; // Google Place ID — used for Place Details API calls
  name: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  rating: number; // 1.0 – 5.0
  reviewCount: number; // user_ratings_total
  lat: number;
  lng: number;
  website?: string;
  priorityScore?: number; // computed by lib/priority-scorer.ts
  addedToQueue?: boolean;
  lastContacted?: Date;
}

// ------------------------------------------------------------
// Review — real Google review fetched via Place Details API
// ------------------------------------------------------------
// CRITICAL: Review text is NEVER fabricated.
// Source: GET /api/places/reviews?placeId=XXX → proxied to Google Places API
// Google Places API field: &fields=reviews
// Each review object from Google:
//   author_name, rating, text, time (Unix), relative_time_description
// ------------------------------------------------------------
export interface Review {
  author: string; // author_name
  rating: number; // 1–5
  text: string; // The actual review text — used verbatim in scripts
  time: number; // Unix timestamp
  relativeTime: string; // "2 months ago" etc.
  profilePhotoUrl?: string; // author's Google profile photo
}

// ------------------------------------------------------------
// Pain Signal — extracted from a real review mentioning
// response/availability issues (key selling point for AutoTask AI)
// ------------------------------------------------------------
export interface PainSignal {
  keyword: string; // The keyword that triggered detection
  quote: string; // The actual review excerpt (verbatim)
  reviewAuthor: string; // Who wrote it
  reviewRating: number; // Their rating
}

// ------------------------------------------------------------
// Call Outcome
// ------------------------------------------------------------
export type CallOutcome =
  | "interested"
  | "not-interested"
  | "voicemail"
  | "callback"
  | "booked"
  | "no-answer";

// ------------------------------------------------------------
// CallLog — records what happened during/after a call
// ------------------------------------------------------------
export interface CallLog {
  id: string;
  leadId: string;
  leadName: string;
  outcome: CallOutcome;
  notes: string;
  timestamp: Date;
  durationSeconds?: number;
  scriptUsed?: "call" | "voicemail" | "generic";
}

// ------------------------------------------------------------
// CallbackEntry — scheduled follow-up call
// ------------------------------------------------------------
export interface CallbackEntry {
  id: string;
  leadId: string;
  leadName: string;
  leadPhone: string;
  scheduledFor: Date;
  priority: "high" | "medium" | "low";
  note: string;
  createdAt: Date;
}

// ------------------------------------------------------------
// SearchParams — inputs to the Lead Search module
// ------------------------------------------------------------
export interface SearchParams {
  query: string; // "HVAC" or "HVAC Contractor"
  city: string;
  state: string;
  zip: string;
  radius: number; // meters (e.g. 16093 = 10 miles)
}

// ------------------------------------------------------------
// Pipeline Stage
// ------------------------------------------------------------
export type PipelineStage =
  | "new"
  | "contacted"
  | "interested"
  | "demo-scheduled"
  | "closed-won"
  | "closed-lost";

export interface PipelineLead extends Lead {
  stage: PipelineStage;
  movedAt: Date;
  notes?: string;
}

// ------------------------------------------------------------
// Analytics Snapshot
// ------------------------------------------------------------
export interface AnalyticsSnapshot {
  totalLeads: number;
  callsMade: number;
  demosBooked: number;
  voicemailsLeft: number;
  conversionRate: number; // demos / calls
  topState: string;
  avgRatingTargeted: number;
}

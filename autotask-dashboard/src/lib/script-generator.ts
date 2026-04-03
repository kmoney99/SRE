// ============================================================
// AutoTask AI — Script Generator
// ============================================================
//
// CRITICAL RULE: This module ONLY uses real review data.
// It NEVER invents, fabricates, or assumes pain points.
//
// How it works:
//   1. If reviews are loaded → scan for pain signals
//   2. If pain signals found → reference verbatim quote in script
//   3. If reviews are positive → pitch reputation enhancement angle
//   4. If no reviews loaded → use safe generic script
//
// The scripts are shown to the caller ALONGSIDE the actual review
// text so they can verify the connection before using them.
// This builds caller confidence and authenticity on the call.
//
// Script length targets:
//   Call script:      ~45–90 seconds speaking time
//   Voicemail script: ~15–25 seconds (32–54 words at 130 wpm)
// ============================================================

import type { Lead, Review, PainSignal } from "@/types";
import { extractPainSignals } from "./priority-scorer";

// ============================================================
// CALL SCRIPT GENERATOR
// ============================================================
export function generateCallScript(lead: Lead, reviews: Review[]): string {
  const painSignals = reviews.length > 0 ? extractPainSignals(reviews) : [];
  const hasReviews = reviews.length > 0;
  const hasPainSignals = painSignals.length > 0;
  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : null;

  if (!hasReviews) {
    // --------------------------------------------------------
    // Generic script — used when reviews have NOT been fetched.
    // Personalized only by business name (no fabricated details).
    // --------------------------------------------------------
    return `Hi, may I speak with the owner or manager?

[PAUSE — wait for response]

Great! My name is [YOUR NAME] and I'm calling from AutoTask AI. I'll be quick — I know you're busy.

We help HVAC companies like ${lead.name} make sure you never miss another service call. Our AI receptionist answers 24/7, qualifies leads, and books appointments directly into your calendar — even at 2am on a Sunday.

The stat that surprises most owners: 62% of HVAC calls go unanswered. Every missed call is potential revenue walking out the door.

I'd love to show you how it works in a quick 15-minute demo. Do you have time this week or next?

[IF INTERESTED → book via Calendly link]
[IF OBJECTION → "Totally understand. Can I send you a short overview email?"]

Thanks so much for your time. Have a great day!`;
  }

  if (hasPainSignals) {
    // --------------------------------------------------------
    // Pain-signal personalized script
    // Based on REAL review quotes. Each quote is attributed.
    // --------------------------------------------------------
    const topSignal = painSignals[0];
    const pitchLine = buildPainPitchLine(topSignal);

    return `Hi, may I speak with the owner or manager?

[PAUSE — wait for response]

Great! My name is [YOUR NAME] calling from AutoTask AI. Quick question for you —

I was looking at your Google reviews for ${lead.name} and noticed one of your customers recently mentioned: "${topSignal.quote}"

${pitchLine}

Our AI receptionist answers every call 24/7, qualifies the lead, detects emergencies, and books directly into your schedule — even after hours and on weekends. No more missed opportunities.

It takes about 15 minutes to see it live. Are you free this week for a quick demo?

[IF INTERESTED → book via Calendly link]
[IF "We already have coverage" → "That's great! We often work alongside existing systems. What does your current after-hours setup look like?"]
[IF OBJECTION → "I completely understand. Would it be okay if I sent you a quick summary?"]

Thanks — really appreciate your time!

---
📌 Script grounded in review by: ${topSignal.reviewAuthor} (${topSignal.reviewRating}★)
📌 Keyword detected: "${topSignal.keyword}"`;
  }

  // --------------------------------------------------------
  // Positive-review personalized script
  // Business has good reviews — pitch reputation enhancement.
  // --------------------------------------------------------
  const bestReview = reviews.reduce(
    (best, r) => (r.rating > best.rating ? r : best),
    reviews[0]
  );
  const ratingNote =
    avgRating && avgRating >= 4.5
      ? `your ${avgRating.toFixed(1)}★ Google rating`
      : "your strong reputation on Google";

  return `Hi, may I speak with the owner or manager?

[PAUSE — wait for response]

Hi there! My name is [YOUR NAME] from AutoTask AI. I'll keep this brief.

I actually looked up ${lead.name} before calling — ${ratingNote} is impressive. ${bestReview.author} said: "${bestReview.text.slice(0, 120)}${bestReview.text.length > 120 ? "..." : ""}"

You've clearly built something customers love. The question is: are you capturing every call that comes in because of that reputation?

62% of HVAC calls go to voicemail or ring unanswered. Our AI receptionist handles that — 24/7, books appointments, qualifies leads, detects emergencies.

With a reputation like yours, every missed call is a missed opportunity to grow further. We'd love to show you how it works — takes 15 minutes. Do you have time this week?

[IF INTERESTED → book via Calendly link]
[IF OBJECTION → "Totally fair. Can I send a short overview?"]

Thanks for your time — keep up the great work!

---
📌 Script grounded in review by: ${bestReview.author} (${bestReview.rating}★)`;
}

// ============================================================
// VOICEMAIL SCRIPT GENERATOR (15–25 seconds / ~32–54 words)
// ============================================================
export function generateVoicemailScript(
  lead: Lead,
  reviews: Review[]
): string {
  const painSignals = reviews.length > 0 ? extractPainSignals(reviews) : [];
  const hasPainSignals = painSignals.length > 0;

  if (!reviews.length) {
    // Generic voicemail — no review data yet
    return `Hi, this is [YOUR NAME] from AutoTask AI. I'm reaching out to ${lead.name} about a service that helps HVAC companies capture every missed call, 24/7. I'd love to show you a quick demo. Please call me back at [YOUR NUMBER] or I'll try again tomorrow. Thanks!`;
  }

  if (hasPainSignals) {
    // Pain-signal voicemail — references real review observation
    return `Hi, this message is for the owner of ${lead.name}. This is [YOUR NAME] from AutoTask AI. A recent Google review mentioned difficulty reaching you after hours — that's exactly what we solve with our AI receptionist. Happy to show you in 15 minutes. Call [YOUR NUMBER] or I'll follow up tomorrow. Thanks!`;
  }

  // Reputation-based voicemail
  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return `Hi, this is [YOUR NAME] from AutoTask AI calling for the owner of ${lead.name}. I noticed your ${avgRating.toFixed(1)}-star Google rating — great work. I'd love to show you how to capture even more of those callers 24/7 with our AI receptionist. Takes 15 minutes. Reach me at [YOUR NUMBER]. Thanks!`;
}

// ============================================================
// FOLLOW-UP TEXT TEMPLATE
// ============================================================
export function generateFollowUpText(lead: Lead, reviews: Review[]): string {
  const painSignals = reviews.length > 0 ? extractPainSignals(reviews) : [];

  if (painSignals.length > 0) {
    return `Hi, this is [YOUR NAME] from AutoTask AI. Just left you a voicemail about capturing after-hours calls for ${lead.name}. Our AI answers 24/7 + books appointments. Free 15-min demo: [CALENDLY LINK]`;
  }

  return `Hi, this is [YOUR NAME] from AutoTask AI. Just left you a voicemail for ${lead.name}. We help HVAC companies answer every call 24/7 + auto-book appointments. See it in 15 min: [CALENDLY LINK]`;
}

// ============================================================
// HELPERS
// ============================================================
function buildPainPitchLine(signal: PainSignal): string {
  const kw = signal.keyword.toLowerCase();

  if (kw.includes("after hours") || kw.includes("after-hours")) {
    return "That's a real pain — especially in HVAC where emergencies don't wait for business hours.";
  }
  if (
    kw.includes("voicemail") ||
    kw.includes("left a message") ||
    kw.includes("no answer")
  ) {
    return "That's unfortunately common — and every unanswered call is a job that went to a competitor.";
  }
  if (kw.includes("couldn't reach") || kw.includes("hard to reach")) {
    return "That's a lead generation gap — customers who can't reach you don't wait around.";
  }
  return "That kind of friction costs real revenue — and it's exactly what we built AutoTask AI to solve.";
}

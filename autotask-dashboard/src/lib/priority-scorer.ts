// ============================================================
// AutoTask AI — Lead Priority Scorer
// ============================================================
//
// Determines how urgently a caller should contact a lead.
// Higher score = call first.
//
// Formula:
//   score = (ratingComponent) + (reviewVolumeComponent) + (painSignalBonus)
//
//   ratingComponent:     (5 - rating) * 15
//     → Lower-rated businesses may have unresolved call-answering issues
//     → BUT very high-rated businesses (4.8+) are still valuable targets
//     → So: blended approach — also reward high ratings for social proof pitch
//
//   reviewVolumeComponent: min(reviewCount, 100) * 0.3
//     → More reviews = more established business = bigger opportunity
//
//   painSignalBonus: up to +25 points
//     → Triggered by keywords in real Google reviews that signal
//       unanswered calls or after-hours availability problems —
//       the exact pain AutoTask AI solves.
//     → Only applied when reviews have been fetched.
//
// Score range: ~0 – 100
// ============================================================

import type { Lead, Review, PainSignal } from "@/types";

// Keywords in Google reviews that indicate a call-answering problem.
// These are checked case-insensitively against real review text.
// NEVER add synthetic keywords — only real patterns we've observed.
export const PAIN_SIGNAL_KEYWORDS = [
  "unanswered",
  "couldn't reach",
  "couldnt reach",
  "no answer",
  "never called back",
  "didn't call back",
  "didnt call back",
  "voicemail",
  "left a message",
  "left message",
  "after hours",
  "after-hours",
  "missed my call",
  "hard to reach",
  "hard to get",
  "nobody answered",
  "no one answered",
  "phone keeps ringing",
  "rings and rings",
  "couldn't get through",
  "couldnt get through",
];

/**
 * Extract pain signals from real reviews.
 * Returns an array of verbatim quotes + metadata.
 * NEVER fabricates — only returns what's actually in the review text.
 */
export function extractPainSignals(reviews: Review[]): PainSignal[] {
  const signals: PainSignal[] = [];

  for (const review of reviews) {
    const lowerText = review.text.toLowerCase();
    for (const keyword of PAIN_SIGNAL_KEYWORDS) {
      if (lowerText.includes(keyword)) {
        // Extract the sentence containing the keyword for context
        const sentences = review.text.split(/[.!?]/);
        const relevantSentence = sentences.find((s) =>
          s.toLowerCase().includes(keyword)
        );
        if (relevantSentence && relevantSentence.trim().length > 10) {
          signals.push({
            keyword,
            quote: relevantSentence.trim(),
            reviewAuthor: review.author,
            reviewRating: review.rating,
          });
        }
        break; // One signal per review
      }
    }
  }

  return signals;
}

/**
 * Compute a priority score for a lead.
 * @param lead - The HVAC business
 * @param reviews - Real fetched reviews (empty array if not yet fetched)
 */
export function computePriorityScore(lead: Lead, reviews: Review[]): number {
  // Component 1: Rating-based score
  // High-rated (4.5+): strong pitch on reputation enhancement
  // Low-rated (< 4.0): strong pitch on fixing responsiveness issues
  // Both are high-value targets, just different angles.
  const ratingComponent =
    lead.rating >= 4.5
      ? lead.rating * 10 // Reward high ratings
      : (5 - lead.rating) * 12; // Amplify pain signal for low ratings

  // Component 2: Review volume (more reviews = more established business)
  const reviewVolumeComponent = Math.min(lead.reviewCount, 100) * 0.3;

  // Component 3: Pain signal bonus (only when reviews are loaded)
  let painSignalBonus = 0;
  if (reviews.length > 0) {
    const signals = extractPainSignals(reviews);
    // Each unique pain signal adds to the bonus (max +25)
    painSignalBonus = Math.min(signals.length * 10, 25);
  }

  const total = ratingComponent + reviewVolumeComponent + painSignalBonus;
  return Math.round(total * 10) / 10; // Round to 1 decimal
}

/**
 * Sort leads by priority score descending.
 * Leads without scores go to the bottom.
 */
export function sortByPriority(
  leads: Lead[],
  reviewsMap: Record<string, Review[]>
): Lead[] {
  return [...leads]
    .map((lead) => ({
      ...lead,
      priorityScore: computePriorityScore(
        lead,
        reviewsMap[lead.placeId] ?? []
      ),
    }))
    .sort((a, b) => (b.priorityScore ?? 0) - (a.priorityScore ?? 0));
}

/**
 * Get a human-readable priority label.
 */
export function getPriorityLabel(score: number): {
  label: string;
  color: string;
} {
  if (score >= 65)
    return { label: "Hot", color: "text-red-600 bg-red-50 border-red-200" };
  if (score >= 45)
    return {
      label: "Warm",
      color: "text-amber-600 bg-amber-50 border-amber-200",
    };
  return {
    label: "Cool",
    color: "text-blue-600 bg-blue-50 border-blue-200",
  };
}

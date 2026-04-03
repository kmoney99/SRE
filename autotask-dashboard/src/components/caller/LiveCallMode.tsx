"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone,
  PhoneOff,
  Star,
  MapPin,
  ExternalLink,
  RefreshCw,
  Calendar,
} from "lucide-react";
import { ScriptGenerator } from "./ScriptGenerator";
import { CallLogger } from "./CallLogger";
import { VoicemailDropper } from "./VoicemailDropper";
import { ReviewFetcher } from "@/components/reviews/ReviewFetcher";
import { useCallerStore } from "@/store/useCallerStore";
import { useReviewStore } from "@/store/useReviewStore";
import { useCallTimer } from "@/hooks/useCallTimer";
import { formatDuration } from "@/lib/utils";
import type { Lead } from "@/types";

interface LiveCallModeProps {
  lead: Lead;
  onEndCall: () => void;
}

const CALENDLY_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL ??
  "https://calendly.com/autotask-ai/demo";

export function LiveCallMode({ lead, onEndCall }: LiveCallModeProps) {
  const { callStartTime, endCall } = useCallerStore();
  const { fetchReviews, loading, reviews } = useReviewStore();
  const elapsed = useCallTimer(callStartTime);
  const [showVoicemail, setShowVoicemail] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const isLoadingReviews = loading[lead.placeId] ?? false;
  const hasReviews = reviews[lead.placeId] !== undefined;

  const handleEndCall = () => {
    endCall();
    onEndCall();
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Call header bar */}
      <div className="bg-slate-900 text-white px-5 py-3 flex items-center justify-between rounded-t-xl">
        <div className="flex items-center gap-4">
          {/* Live indicator */}
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-emerald-400 font-semibold text-sm">LIVE</span>
          </div>

          {/* Business info */}
          <div>
            <div className="font-bold text-white">{lead.name}</div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mt-0.5">
              <a
                href={`tel:${lead.phone}`}
                className="font-mono hover:text-white transition-colors"
              >
                {lead.phone}
              </a>
              <span className="flex items-center gap-1">
                <MapPin size={10} />
                {lead.city}, {lead.state}
              </span>
              <span className="flex items-center gap-1 text-amber-400">
                <Star size={10} fill="currentColor" />
                {lead.rating} ({lead.reviewCount})
              </span>
            </div>
          </div>
        </div>

        {/* Timer + end call */}
        <div className="flex items-center gap-3">
          {/* Timer */}
          <div className="timer-active">{formatDuration(elapsed)}</div>

          {/* Fetch reviews (quick access) */}
          <button
            onClick={() => fetchReviews(lead.placeId)}
            disabled={isLoadingReviews}
            title={hasReviews ? "Refresh reviews" : "Fetch reviews for script personalization"}
            className="flex items-center gap-1.5 text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50"
          >
            <RefreshCw
              size={11}
              className={isLoadingReviews ? "animate-spin" : ""}
            />
            {hasReviews ? "Refresh" : "Get Reviews"}
          </button>

          {/* Calendly booking */}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 py-1.5 rounded-lg transition-colors font-semibold"
          >
            <Calendar size={11} />
            Book Demo
            <ExternalLink size={9} />
          </a>

          {/* End call */}
          <button
            onClick={handleEndCall}
            className="flex items-center gap-1.5 text-xs bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg transition-colors font-semibold"
          >
            <PhoneOff size={11} />
            End Call
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* LEFT: Script panel (60%) */}
        <div className="w-[58%] flex flex-col p-5 border-r border-slate-100 overflow-hidden">
          <ScriptGenerator
            lead={lead}
            onVoicemailMode={() => setShowVoicemail(true)}
          />
        </div>

        {/* RIGHT: Log + tools (40%) */}
        <div className="w-[42%] flex flex-col overflow-y-auto scrollbar-thin">
          {/* Voicemail dropper (shown when VM tab selected or collapsed) */}
          <div className="border-b border-slate-100">
            <button
              onClick={() => setShowVoicemail(!showVoicemail)}
              className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <PhoneOff size={14} className="text-slate-500" />
                Voicemail + Callback
              </div>
              <span className="text-slate-300 text-xs">
                {showVoicemail ? "▲" : "▼"}
              </span>
            </button>
            {showVoicemail && (
              <div className="px-5 pb-4">
                <VoicemailDropper lead={lead} />
              </div>
            )}
          </div>

          {/* Reviews quick-view */}
          <div className="border-b border-slate-100">
            <button
              onClick={() => setShowReviews(!showReviews)}
              className="w-full flex items-center justify-between px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Star size={14} className="text-amber-500" />
                Reviews
                {hasReviews && reviews[lead.placeId]?.length ? (
                  <span className="text-xs bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full">
                    {reviews[lead.placeId]?.length}
                  </span>
                ) : null}
              </div>
              <span className="text-slate-300 text-xs">
                {showReviews ? "▲" : "▼"}
              </span>
            </button>
            {showReviews && (
              <div className="px-5 pb-4">
                <ReviewFetcher placeId={lead.placeId} compact />
              </div>
            )}
          </div>

          {/* Call logger */}
          <div className="flex-1 p-5">
            <CallLogger
              lead={lead}
              durationSeconds={elapsed}
              onOutcomeLogged={() => {}}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

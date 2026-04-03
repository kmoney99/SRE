"use client";

import { useState } from "react";
import { FileText, PhoneOff, Copy, Check, AlertCircle, Shield } from "lucide-react";
import { useReviewStore } from "@/store/useReviewStore";
import { generateCallScript, generateVoicemailScript } from "@/lib/script-generator";
import { extractPainSignals } from "@/lib/priority-scorer";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";

interface ScriptGeneratorProps {
  lead: Lead;
  onVoicemailMode?: () => void;
}

export function ScriptGenerator({ lead, onVoicemailMode }: ScriptGeneratorProps) {
  const { reviews, loading } = useReviewStore();
  const [tab, setTab] = useState<"call" | "voicemail">("call");
  const [copied, setCopied] = useState(false);

  const leadReviews = reviews[lead.placeId] ?? [];
  const isLoadingReviews = loading[lead.placeId] ?? false;
  const hasReviews = reviews[lead.placeId] !== undefined;
  const painSignals = leadReviews.length > 0 ? extractPainSignals(leadReviews) : [];
  const hasPainSignals = painSignals.length > 0;

  const callScript = generateCallScript(lead, leadReviews);
  const vmScript = generateVoicemailScript(lead, leadReviews);
  const activeScript = tab === "call" ? callScript : vmScript;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeScript);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Script type tabs */}
      <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1 mb-3">
        <button
          onClick={() => setTab("call")}
          className={cn(
            "flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all flex-1 justify-center",
            tab === "call"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          <FileText size={13} />
          Call Script
        </button>
        <button
          onClick={() => {
            setTab("voicemail");
            onVoicemailMode?.();
          }}
          className={cn(
            "flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-all flex-1 justify-center",
            tab === "voicemail"
              ? "bg-white text-slate-900 shadow-sm"
              : "text-slate-500 hover:text-slate-700"
          )}
        >
          <PhoneOff size={13} />
          Voicemail Script
        </button>
      </div>

      {/* Personalization status */}
      <PersonalizationBadge
        hasReviews={hasReviews}
        reviewCount={leadReviews.length}
        hasPainSignals={hasPainSignals}
        painSignalCount={painSignals.length}
        isLoading={isLoadingReviews}
      />

      {/* Pain signal highlight */}
      {hasPainSignals && (
        <div className="mb-3 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          <div className="text-xs font-semibold text-amber-700 mb-1">
            ⚡ {painSignals.length} pain signal{painSignals.length > 1 ? "s" : ""} detected in reviews
          </div>
          {painSignals.slice(0, 2).map((s, i) => (
            <div key={i} className="text-xs text-amber-600 mt-1">
              <span className="font-medium">{s.reviewAuthor}:</span>{" "}
              <em>"{s.quote}"</em>
            </div>
          ))}
        </div>
      )}

      {/* Script content */}
      <div className="flex-1 relative">
        <div className="absolute inset-0 overflow-y-auto scrollbar-thin rounded-lg border border-slate-200 bg-white p-4">
          <pre className="script-text text-sm">{activeScript}</pre>
        </div>
      </div>

      {/* Footer actions */}
      <div className="flex items-center gap-2 mt-3">
        <button
          onClick={handleCopy}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all border",
            copied
              ? "bg-emerald-50 border-emerald-200 text-emerald-700"
              : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
          )}
        >
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? "Copied!" : "Copy Script"}
        </button>
        {tab === "voicemail" && (
          <span className="text-xs text-slate-400">
            ~{Math.round(activeScript.split(" ").filter(w => w.length > 0).length / 130 * 60)}s read time
          </span>
        )}
      </div>
    </div>
  );
}

function PersonalizationBadge({
  hasReviews,
  reviewCount,
  hasPainSignals,
  painSignalCount,
  isLoading,
}: {
  hasReviews: boolean;
  reviewCount: number;
  hasPainSignals: boolean;
  painSignalCount: number;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="mb-3 flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
        <div className="w-3 h-3 border-2 border-slate-300 border-t-indigo-500 rounded-full animate-spin" />
        <span className="text-xs text-slate-500">Fetching reviews for personalization...</span>
      </div>
    );
  }

  if (!hasReviews) {
    return (
      <div className="mb-3 flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
        <AlertCircle size={13} className="text-slate-400 mt-0.5 flex-shrink-0" />
        <div className="text-xs text-slate-500">
          <strong className="text-slate-600">Generic script</strong> — fetch reviews to
          personalize based on real customer feedback
        </div>
      </div>
    );
  }

  if (reviewCount === 0) {
    return (
      <div className="mb-3 flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
        <AlertCircle size={13} className="text-slate-400 mt-0.5 flex-shrink-0" />
        <span className="text-xs text-slate-500">
          No reviews found — using generic script (no fabricated details)
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-3 flex items-start gap-2 rounded-lg px-3 py-2 border",
        hasPainSignals
          ? "bg-amber-50 border-amber-200"
          : "bg-emerald-50 border-emerald-200"
      )}
    >
      <Shield
        size={13}
        className={cn(
          "mt-0.5 flex-shrink-0",
          hasPainSignals ? "text-amber-500" : "text-emerald-500"
        )}
      />
      <div
        className={cn(
          "text-xs",
          hasPainSignals ? "text-amber-700" : "text-emerald-700"
        )}
      >
        <strong>
          {hasPainSignals
            ? `Pain-signal script`
            : "Reputation-based script"}
        </strong>{" "}
        — personalized from {reviewCount} real Google review
        {reviewCount > 1 ? "s" : ""}
        {hasPainSignals ? ` · ${painSignalCount} pain signal${painSignalCount > 1 ? "s" : ""} found` : ""}
      </div>
    </div>
  );
}

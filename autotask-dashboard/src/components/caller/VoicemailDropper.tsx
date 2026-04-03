"use client";

import { useState } from "react";
import { PhoneOff, Copy, Check, Clock, Calendar, MessageSquare } from "lucide-react";
import { useReviewStore } from "@/store/useReviewStore";
import { useCallerStore } from "@/store/useCallerStore";
import { generateVoicemailScript, generateFollowUpText } from "@/lib/script-generator";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";

interface VoicemailDropperProps {
  lead: Lead;
}

type CallbackTime = "2h" | "tomorrow-9am" | "tomorrow-2pm" | "monday-9am";

const CALLBACK_OPTIONS: { id: CallbackTime; label: string; icon: React.ElementType }[] = [
  { id: "2h", label: "In 2 hours", icon: Clock },
  { id: "tomorrow-9am", label: "Tomorrow 9am", icon: Calendar },
  { id: "tomorrow-2pm", label: "Tomorrow 2pm", icon: Calendar },
  { id: "monday-9am", label: "Monday 9am", icon: Calendar },
];

function getCallbackDate(option: CallbackTime): Date {
  const now = new Date();
  switch (option) {
    case "2h":
      return new Date(now.getTime() + 2 * 60 * 60 * 1000);
    case "tomorrow-9am": {
      const d = new Date(now);
      d.setDate(d.getDate() + 1);
      d.setHours(9, 0, 0, 0);
      return d;
    }
    case "tomorrow-2pm": {
      const d = new Date(now);
      d.setDate(d.getDate() + 1);
      d.setHours(14, 0, 0, 0);
      return d;
    }
    case "monday-9am": {
      const d = new Date(now);
      const daysUntilMonday = (8 - d.getDay()) % 7 || 7;
      d.setDate(d.getDate() + daysUntilMonday);
      d.setHours(9, 0, 0, 0);
      return d;
    }
  }
}

export function VoicemailDropper({ lead }: VoicemailDropperProps) {
  const { reviews } = useReviewStore();
  const { scheduleCallback } = useCallerStore();
  const [copiedVm, setCopiedVm] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [scheduledFor, setScheduledFor] = useState<CallbackTime | null>(null);
  const [showFollowUp, setShowFollowUp] = useState(false);

  const leadReviews = reviews[lead.placeId] ?? [];
  const vmScript = generateVoicemailScript(lead, leadReviews);
  const followUpText = generateFollowUpText(lead, leadReviews);

  // Word count for timing estimate (~130 wpm)
  const wordCount = vmScript.split(/\s+/).filter(Boolean).length;
  const estimatedSeconds = Math.round(wordCount / 130 * 60);

  const handleCopyVoicemail = async () => {
    await navigator.clipboard.writeText(vmScript);
    setCopiedVm(true);
    setShowFollowUp(true);
    setTimeout(() => setCopiedVm(false), 2000);
  };

  const handleCopyFollowUp = async () => {
    await navigator.clipboard.writeText(followUpText);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const handleScheduleCallback = (option: CallbackTime) => {
    const scheduledDate = getCallbackDate(option);
    scheduleCallback({
      leadId: lead.id,
      leadName: lead.name,
      leadPhone: lead.phone,
      scheduledFor: scheduledDate,
      priority: "medium",
      note: "Called — left voicemail",
    });
    setScheduledFor(option);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center gap-2">
        <PhoneOff size={15} className="text-slate-600" />
        <h3 className="text-sm font-semibold text-slate-900">Voicemail Script</h3>
        <span className="text-xs text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
          ~{estimatedSeconds}s
        </span>
      </div>

      {/* Script box */}
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <p className="text-sm text-slate-700 leading-relaxed font-serif">
          {vmScript}
        </p>
      </div>

      {/* Copy voicemail */}
      <button
        onClick={handleCopyVoicemail}
        className={cn(
          "w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold transition-all border-2",
          copiedVm
            ? "bg-emerald-50 border-emerald-300 text-emerald-700"
            : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
        )}
      >
        {copiedVm ? <Check size={15} /> : <Copy size={15} />}
        {copiedVm ? "Copied to clipboard!" : "Copy Voicemail Script"}
      </button>

      {/* Callback scheduler */}
      <div>
        <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-2">
          Schedule Callback
        </h4>
        <div className="grid grid-cols-2 gap-2">
          {CALLBACK_OPTIONS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => handleScheduleCallback(id)}
              disabled={scheduledFor !== null}
              className={cn(
                "flex items-center gap-2 p-2.5 rounded-lg text-xs font-medium transition-all border",
                scheduledFor === id
                  ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                  : scheduledFor !== null
                  ? "bg-slate-50 border-slate-200 text-slate-300 cursor-not-allowed"
                  : "bg-white border-slate-200 text-slate-600 hover:border-amber-300 hover:bg-amber-50 hover:text-amber-700"
              )}
            >
              <Icon size={12} />
              {scheduledFor === id ? "✓ " : ""}{label}
            </button>
          ))}
        </div>
        {scheduledFor && (
          <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
            <Check size={11} />
            Callback scheduled · Added to Callback Queue
          </p>
        )}
      </div>

      {/* Follow-up text suggestion */}
      {showFollowUp && (
        <div className="border border-indigo-200 bg-indigo-50 rounded-lg p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <MessageSquare size={13} className="text-indigo-600" />
              <span className="text-xs font-semibold text-indigo-700">
                Send follow-up text?
              </span>
            </div>
            <button
              onClick={handleCopyFollowUp}
              className={cn(
                "flex items-center gap-1 text-xs px-2 py-1 rounded-md transition-all",
                copiedText
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              )}
            >
              {copiedText ? <Check size={11} /> : <Copy size={11} />}
              {copiedText ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className="text-xs text-indigo-700 leading-relaxed">
            {followUpText}
          </p>
        </div>
      )}
    </div>
  );
}

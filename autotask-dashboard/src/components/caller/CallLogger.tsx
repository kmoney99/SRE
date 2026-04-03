"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  PhoneOff,
  Clock,
  Calendar,
  PhoneMissed,
} from "lucide-react";
import { useCallerStore } from "@/store/useCallerStore";
import { cn } from "@/lib/utils";
import type { CallOutcome, Lead } from "@/types";

interface CallLoggerProps {
  lead: Lead;
  durationSeconds: number;
  onOutcomeLogged?: (outcome: CallOutcome) => void;
}

const OUTCOMES: {
  outcome: CallOutcome;
  label: string;
  icon: React.ElementType;
  classes: string;
  hotkey: string;
}[] = [
  {
    outcome: "booked",
    label: "Demo Booked! 🎉",
    icon: Calendar,
    classes: "border-emerald-400 bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
    hotkey: "B",
  },
  {
    outcome: "interested",
    label: "Interested",
    icon: CheckCircle2,
    classes: "border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100",
    hotkey: "I",
  },
  {
    outcome: "callback",
    label: "Schedule Callback",
    icon: Clock,
    classes: "border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100",
    hotkey: "C",
  },
  {
    outcome: "voicemail",
    label: "Left Voicemail",
    icon: PhoneOff,
    classes: "border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100",
    hotkey: "V",
  },
  {
    outcome: "no-answer",
    label: "No Answer",
    icon: PhoneMissed,
    classes: "border-slate-300 bg-slate-50 text-slate-500 hover:bg-slate-100",
    hotkey: "N",
  },
  {
    outcome: "not-interested",
    label: "Not Interested",
    icon: XCircle,
    classes: "border-red-200 bg-red-50 text-red-600 hover:bg-red-100",
    hotkey: "X",
  },
];

export function CallLogger({ lead, durationSeconds, onOutcomeLogged }: CallLoggerProps) {
  const { logOutcome, endCall, scheduleCallback } = useCallerStore();
  const [notes, setNotes] = useState("");
  const [logged, setLogged] = useState(false);

  const handleOutcome = (outcome: CallOutcome) => {
    logOutcome(lead.id, lead.name, outcome, notes, durationSeconds);

    // Auto-schedule callback if needed
    if (outcome === "callback") {
      const tomorrow9am = new Date();
      tomorrow9am.setDate(tomorrow9am.getDate() + 1);
      tomorrow9am.setHours(9, 0, 0, 0);
      scheduleCallback({
        leadId: lead.id,
        leadName: lead.name,
        leadPhone: lead.phone,
        scheduledFor: tomorrow9am,
        priority: "medium",
        note: notes || "Requested callback",
      });
    }

    setLogged(true);
    onOutcomeLogged?.(outcome);

    // End the call
    setTimeout(() => {
      endCall();
      setLogged(false);
      setNotes("");
    }, 1500);
  };

  if (logged) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3 py-8">
        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
          <CheckCircle2 size={24} className="text-emerald-600" />
        </div>
        <p className="text-slate-600 font-medium text-sm">Logged! Moving to next...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 mb-1">Log Outcome</h3>
        <p className="text-xs text-slate-400">Select the result of this call</p>
      </div>

      {/* Outcome buttons */}
      <div className="grid grid-cols-1 gap-2">
        {OUTCOMES.map(({ outcome, label, icon: Icon, classes, hotkey }) => (
          <button
            key={outcome}
            onClick={() => handleOutcome(outcome)}
            className={cn("outcome-btn", classes)}
          >
            <Icon size={15} />
            <span className="flex-1 text-left">{label}</span>
            <span className="text-xs opacity-40 font-mono">[{hotkey}]</span>
          </button>
        ))}
      </div>

      {/* Notes */}
      <div>
        <label className="block text-xs font-medium text-slate-600 mb-1">
          Notes (optional)
        </label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="E.g., Spoke with John, asked about pricing..."
          rows={3}
          className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
        />
      </div>
    </div>
  );
}

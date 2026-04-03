"use client";

import { useState } from "react";
import { Phone, Clock, BarChart3 } from "lucide-react";
import { CallQueue } from "./CallQueue";
import { CallbackQueue } from "./CallbackQueue";
import { LiveCallMode } from "./LiveCallMode";
import { useCallerStore } from "@/store/useCallerStore";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";

type QueueTab = "calls" | "callbacks";

export function CallerWorkspace() {
  const { isInCall, activeCallLeadId, queue, callbacks, startCall, endCall } =
    useCallerStore();
  const [queueTab, setQueueTab] = useState<QueueTab>("calls");

  const activeLead = queue.find((l) => l.id === activeCallLeadId);

  const handleStartCall = (lead: Lead) => {
    startCall(lead.id);
  };

  const handleEndCall = () => {
    endCall();
  };

  return (
    <div className="flex h-[calc(100vh-65px)] overflow-hidden rounded-none">
      {/* LEFT PANEL: Queue (fixed width) */}
      <aside className="w-80 flex-shrink-0 border-r border-slate-200 bg-white flex flex-col">
        {/* Queue header + tabs */}
        <div className="px-4 pt-4 pb-0">
          <h2 className="font-bold text-slate-900 text-base mb-3">
            Outreach Queue
          </h2>
          <div className="flex gap-1 bg-slate-100 rounded-lg p-1">
            <button
              onClick={() => setQueueTab("calls")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex-1 justify-center",
                queueTab === "calls"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Phone size={11} />
              Leads
              {queue.length > 0 && (
                <span className="bg-indigo-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold min-w-[18px] text-center">
                  {queue.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setQueueTab("callbacks")}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all flex-1 justify-center",
                queueTab === "callbacks"
                  ? "bg-white text-slate-900 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Clock size={11} />
              Callbacks
              {callbacks.length > 0 && (
                <span className="bg-amber-500 text-white text-xs px-1.5 py-0.5 rounded-full font-bold min-w-[18px] text-center">
                  {callbacks.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Priority explanation */}
        {queueTab === "calls" && (
          <div className="mx-4 mt-3 mb-0 bg-indigo-50 border border-indigo-200 rounded-lg px-3 py-2">
            <p className="text-xs text-indigo-600">
              <strong>AI-prioritized</strong> by rating, review count, and
              detected pain signals. Fetch reviews to improve accuracy.
            </p>
          </div>
        )}

        {/* Queue list */}
        <div className="flex-1 overflow-hidden mt-2">
          {queueTab === "calls" ? (
            <CallQueue onStartCall={handleStartCall} />
          ) : (
            <CallbackQueue onStartCall={handleStartCall} />
          )}
        </div>
      </aside>

      {/* MAIN PANEL */}
      <main className="flex-1 overflow-hidden">
        {isInCall && activeLead ? (
          /* Live call mode */
          <LiveCallMode lead={activeLead} onEndCall={handleEndCall} />
        ) : (
          /* Idle state */
          <IdleState onStartCall={handleStartCall} />
        )}
      </main>
    </div>
  );
}

function IdleState({ onStartCall }: { onStartCall: (lead: Lead) => void }) {
  const { queue, callLogs } = useCallerStore();
  const nextLead = queue[0];

  const booked = callLogs.filter((l) => l.outcome === "booked").length;
  const total = callLogs.length;

  return (
    <div className="h-full flex flex-col items-center justify-center bg-slate-50 p-8">
      <div className="max-w-md w-full text-center">
        {/* Icon */}
        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Phone size={28} className="text-indigo-600" />
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-2">
          Ready to Call
        </h2>
        <p className="text-slate-500 mb-8">
          {queue.length > 0
            ? `You have ${queue.length} lead${queue.length !== 1 ? "s" : ""} in queue. Scripts are personalized with real Google reviews.`
            : "Add leads from the Lead Generator to get started."}
        </p>

        {/* Session stats */}
        {total > 0 && (
          <div className="flex justify-center gap-6 mb-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">{total}</div>
              <div className="text-xs text-slate-500">Calls</div>
            </div>
            <div className="w-px bg-slate-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{booked}</div>
              <div className="text-xs text-slate-500">Demos</div>
            </div>
            <div className="w-px bg-slate-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-indigo-600">
                {total > 0 ? Math.round((booked / total) * 100) : 0}%
              </div>
              <div className="text-xs text-slate-500">Rate</div>
            </div>
          </div>
        )}

        {/* Start call button */}
        {nextLead ? (
          <div className="space-y-3">
            <button
              onClick={() => onStartCall(nextLead)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all hover:shadow-lg flex items-center justify-center gap-3"
            >
              <Phone size={20} />
              Call #{queue[0].name}
            </button>
            <p className="text-xs text-slate-400">
              Click any lead in the queue to start a specific call
            </p>
          </div>
        ) : (
          <a
            href="/leads"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 px-6 rounded-xl font-semibold transition-colors"
          >
            Find HVAC Leads →
          </a>
        )}

        {/* Tips */}
        <div className="mt-8 grid grid-cols-1 gap-3 text-left">
          <Tip
            icon="💡"
            title="Fetch reviews before calling"
            desc="Scripts become 2× more personalized when real Google reviews are loaded."
          />
          <Tip
            icon="⚡"
            title="Pain signals = hot leads"
            desc="Reviews mentioning 'no answer' or 'after hours' are your best pitches."
          />
          <Tip
            icon="📞"
            title="Voicemail → Callback flow"
            desc="Drop a voicemail then schedule a callback. Follow-up text template included."
          />
        </div>
      </div>
    </div>
  );
}

function Tip({
  icon,
  title,
  desc,
}: {
  icon: string;
  title: string;
  desc: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-white border border-slate-200 rounded-lg p-3">
      <span className="text-lg leading-none mt-0.5">{icon}</span>
      <div>
        <div className="text-sm font-semibold text-slate-700">{title}</div>
        <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
      </div>
    </div>
  );
}

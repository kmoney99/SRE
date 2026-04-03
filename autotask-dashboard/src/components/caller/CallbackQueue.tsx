"use client";

import { Phone, Trash2, Clock, ChevronRight } from "lucide-react";
import { useCallerStore } from "@/store/useCallerStore";
import { cn } from "@/lib/utils";
import { format, isToday, isTomorrow, isPast } from "date-fns";
import type { Lead } from "@/types";

interface CallbackQueueProps {
  onStartCall: (lead: Lead) => void;
}

export function CallbackQueue({ onStartCall }: CallbackQueueProps) {
  const { callbacks, removeCallback, queue } = useCallerStore();

  if (callbacks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12 text-center px-6">
        <Clock size={24} className="text-slate-300 mb-3" />
        <p className="text-slate-400 text-sm">No callbacks scheduled</p>
        <p className="text-slate-300 text-xs mt-1">
          Use "Drop Voicemail" during a call to schedule follow-ups
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto h-full scrollbar-thin p-3 space-y-2">
      {callbacks.map((cb) => {
        const scheduled = new Date(cb.scheduledFor);
        const isOverdue = isPast(scheduled);
        const isToday_ = isToday(scheduled);
        const isTomorrow_ = isTomorrow(scheduled);

        let timeLabel: string;
        if (isOverdue) timeLabel = "Overdue";
        else if (isToday_)
          timeLabel = `Today at ${format(scheduled, "h:mm a")}`;
        else if (isTomorrow_)
          timeLabel = `Tomorrow at ${format(scheduled, "h:mm a")}`;
        else timeLabel = format(scheduled, "MMM d 'at' h:mm a");

        const lead = queue.find((l) => l.id === cb.leadId);

        return (
          <div
            key={cb.id}
            className={cn(
              "rounded-xl border p-3 bg-white",
              isOverdue
                ? "border-red-300 bg-red-50"
                : "border-slate-200"
            )}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                  isOverdue ? "bg-red-100" : "bg-amber-50"
                )}
              >
                <Clock
                  size={13}
                  className={isOverdue ? "text-red-500" : "text-amber-500"}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm text-slate-900 truncate">
                  {cb.leadName}
                </div>
                <div
                  className={cn(
                    "text-xs font-medium mt-0.5",
                    isOverdue ? "text-red-600" : "text-amber-600"
                  )}
                >
                  {timeLabel}
                </div>
                <div className="text-xs text-slate-500 font-mono mt-0.5">
                  {cb.leadPhone}
                </div>
                {cb.note && (
                  <div className="text-xs text-slate-400 mt-0.5 truncate">
                    {cb.note}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1">
                {lead ? (
                  <button
                    onClick={() => onStartCall(lead)}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <Phone size={10} />
                    Call
                  </button>
                ) : (
                  <a
                    href={`tel:${cb.leadPhone}`}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                  >
                    <Phone size={10} />
                    Dial
                  </a>
                )}
                <button
                  onClick={() => removeCallback(cb.id)}
                  className="p-1 text-slate-300 hover:text-red-500 transition-colors self-end"
                >
                  <Trash2 size={11} />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useCallerStore } from "@/store/useCallerStore";
import {
  Phone,
  PhoneMissed,
  PhoneOff,
  Calendar,
  MessageSquare,
  ThumbsDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CallLog } from "@/types";

const outcomeConfig: Record<
  CallLog["outcome"],
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  booked: {
    icon: Calendar,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    label: "Demo Booked",
  },
  interested: {
    icon: Phone,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
    label: "Interested",
  },
  callback: {
    icon: MessageSquare,
    color: "text-amber-600",
    bg: "bg-amber-50",
    label: "Callback Scheduled",
  },
  voicemail: {
    icon: PhoneOff,
    color: "text-slate-600",
    bg: "bg-slate-100",
    label: "Voicemail Left",
  },
  "no-answer": {
    icon: PhoneMissed,
    color: "text-red-500",
    bg: "bg-red-50",
    label: "No Answer",
  },
  "not-interested": {
    icon: ThumbsDown,
    color: "text-slate-500",
    bg: "bg-slate-100",
    label: "Not Interested",
  },
};

export function RecentActivity() {
  const { callLogs } = useCallerStore();
  const recent = callLogs.slice(0, 10);

  if (recent.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
        <div className="text-center py-8">
          <Phone size={32} className="text-slate-300 mx-auto mb-2" />
          <p className="text-slate-400 text-sm">
            No calls yet today. Head to the{" "}
            <span className="text-indigo-600 font-medium">Caller Workspace</span> to start!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6">
      <h3 className="font-semibold text-slate-900 mb-4">Recent Activity</h3>
      <div className="space-y-3">
        {recent.map((log) => {
          const config = outcomeConfig[log.outcome];
          const Icon = config.icon;
          const time = new Date(log.timestamp);

          return (
            <div
              key={log.id}
              className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <div className={cn("p-2 rounded-lg flex-shrink-0", config.bg)}>
                <Icon size={14} className={config.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-sm text-slate-900 truncate">
                    {log.leadName}
                  </span>
                  <span className="text-xs text-slate-400 flex-shrink-0">
                    {time.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className={cn("text-xs font-semibold", config.color)}>
                    {config.label}
                  </span>
                  {log.durationSeconds && (
                    <span className="text-xs text-slate-400">
                      · {Math.floor(log.durationSeconds / 60)}m{" "}
                      {log.durationSeconds % 60}s
                    </span>
                  )}
                </div>
                {log.notes && (
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {log.notes}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

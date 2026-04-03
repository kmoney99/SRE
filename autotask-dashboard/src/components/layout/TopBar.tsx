"use client";

import { Bell, Search, RefreshCw } from "lucide-react";
import { useCallerStore } from "@/store/useCallerStore";
import { useCallTimer } from "@/hooks/useCallTimer";
import { formatDuration } from "@/lib/utils";

interface TopBarProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function TopBar({ title, subtitle, actions }: TopBarProps) {
  const { isInCall, callStartTime, activeCallLeadId, queue } = useCallerStore();
  const elapsed = useCallTimer(isInCall ? callStartTime : null);

  const activeLead = queue.find((l) => l.id === activeCallLeadId);

  return (
    <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      {/* Title */}
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-slate-500 mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Live call indicator */}
        {isInCall && (
          <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-emerald-700 font-mono font-semibold text-sm">
              {formatDuration(elapsed)}
            </span>
            {activeLead && (
              <span className="text-emerald-600 text-sm">
                — {activeLead.name}
              </span>
            )}
          </div>
        )}

        {/* Custom actions */}
        {actions}

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}

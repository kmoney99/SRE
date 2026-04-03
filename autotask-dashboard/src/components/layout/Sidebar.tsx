"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Search,
  Phone,
  KanbanSquare,
  BarChart3,
  Zap,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCallerStore } from "@/store/useCallerStore";

const navItems = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/leads",
    label: "Lead Generator",
    icon: Search,
  },
  {
    href: "/caller",
    label: "Caller Workspace",
    icon: Phone,
    highlight: true, // Star feature
  },
  {
    href: "/pipeline",
    label: "Pipeline",
    icon: KanbanSquare,
  },
  {
    href: "/analytics",
    label: "Analytics",
    icon: BarChart3,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { queue, isInCall, callbacks } = useCallerStore();

  return (
    <aside className="w-60 flex-shrink-0 bg-slate-900 text-white flex flex-col h-full">
      {/* Brand */}
      <div className="px-5 py-5 border-b border-slate-700/50">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
            <Zap size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-bold text-sm tracking-tight leading-none">
              AutoTask AI
            </div>
            <div className="text-slate-400 text-xs mt-0.5">HVAC Outreach</div>
          </div>
        </div>
      </div>

      {/* Live call banner */}
      {isInCall && (
        <div className="mx-3 mt-3 bg-emerald-500/20 border border-emerald-500/40 rounded-lg px-3 py-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
          <span className="text-emerald-300 text-xs font-semibold">
            Call in progress
          </span>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2">
        <div className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;

            // Badge count for Caller Workspace
            const badge =
              item.href === "/caller"
                ? queue.length + callbacks.length
                : 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-indigo-600 text-white"
                    : item.highlight
                    ? "text-slate-300 hover:bg-indigo-600/20 hover:text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                )}
              >
                <Icon
                  size={17}
                  className={cn(
                    "flex-shrink-0",
                    isActive
                      ? "text-white"
                      : item.highlight
                      ? "text-indigo-400"
                      : "text-slate-500 group-hover:text-slate-300"
                  )}
                />
                <span className="flex-1">{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="text-indigo-400 text-xs font-semibold bg-indigo-400/10 px-1.5 py-0.5 rounded">
                    ★
                  </span>
                )}
                {badge > 0 && (
                  <span
                    className={cn(
                      "text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center",
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-indigo-500 text-white"
                    )}
                  >
                    {badge}
                  </span>
                )}
                {isActive && (
                  <ChevronRight size={14} className="text-white/60" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Stats footer */}
      <div className="px-4 py-4 border-t border-slate-700/50">
        <div className="text-xs text-slate-500 mb-2 font-medium uppercase tracking-wide">
          Today
        </div>
        <TodayStats />
      </div>

      {/* User */}
      <div className="px-4 py-3 border-t border-slate-700/50 flex items-center gap-3">
        <div className="w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center text-xs font-bold">
          JD
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-slate-200 truncate">
            Jane Doe
          </div>
          <div className="text-xs text-slate-500">SDR — AutoTask AI</div>
        </div>
      </div>
    </aside>
  );
}

function TodayStats() {
  const { callLogs } = useCallerStore();
  const today = new Date();

  const todayLogs = callLogs.filter((l) => {
    const d = new Date(l.timestamp);
    return (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  });

  const booked = todayLogs.filter((l) => l.outcome === "booked").length;
  const calls = todayLogs.length;

  return (
    <div className="grid grid-cols-2 gap-2">
      <div className="bg-slate-800 rounded-md px-2 py-1.5 text-center">
        <div className="text-lg font-bold text-white">{calls}</div>
        <div className="text-xs text-slate-500">Calls</div>
      </div>
      <div className="bg-slate-800 rounded-md px-2 py-1.5 text-center">
        <div className="text-lg font-bold text-emerald-400">{booked}</div>
        <div className="text-xs text-slate-500">Demos</div>
      </div>
    </div>
  );
}

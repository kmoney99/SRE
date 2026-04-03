"use client";

import { TopBar } from "@/components/layout/TopBar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { useCallerStore } from "@/store/useCallerStore";
import { useLeadStore } from "@/store/useLeadStore";
import {
  BarChart3,
  Phone,
  Calendar,
  TrendingUp,
  PhoneOff,
  Clock,
  Target,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { CallOutcome } from "@/types";

// Simple bar chart rendered with pure CSS/Tailwind (no recharts dependency needed)
function BarChart({
  data,
  maxValue,
}: {
  data: { label: string; value: number; color: string }[];
  maxValue: number;
}) {
  return (
    <div className="space-y-2.5">
      {data.map(({ label, value, color }) => (
        <div key={label} className="flex items-center gap-3">
          <div className="w-28 text-xs text-slate-500 text-right truncate">
            {label}
          </div>
          <div className="flex-1 bg-slate-100 rounded-full h-5 overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500", color)}
              style={{ width: maxValue > 0 ? `${(value / maxValue) * 100}%` : "0%" }}
            />
          </div>
          <div className="w-8 text-xs font-semibold text-slate-700 text-right">
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}

// Donut chart via SVG
function DonutChart({
  segments,
  size = 120,
}: {
  segments: { label: string; value: number; color: string }[];
  size?: number;
}) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  if (total === 0) {
    return (
      <div className="flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#e2e8f0" strokeWidth="18" />
        </svg>
      </div>
    );
  }

  const r = 45;
  const circumference = 2 * Math.PI * r;
  let offset = 0;

  return (
    <svg width={size} height={size} viewBox="0 0 120 120" style={{ transform: "rotate(-90deg)" }}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="#f1f5f9" strokeWidth="18" />
      {segments.map((seg) => {
        const pct = seg.value / total;
        const dash = pct * circumference;
        const gap = circumference - dash;
        const currentOffset = offset;
        offset += dash;
        return (
          <circle
            key={seg.label}
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth="18"
            strokeDasharray={`${dash} ${gap}`}
            strokeDashoffset={-currentOffset}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

const OUTCOME_CONFIG: Record<
  CallOutcome,
  { label: string; color: string; svgColor: string }
> = {
  booked: { label: "Demo Booked", color: "bg-emerald-500", svgColor: "#10b981" },
  interested: { label: "Interested", color: "bg-indigo-500", svgColor: "#6366f1" },
  callback: { label: "Callback", color: "bg-amber-400", svgColor: "#f59e0b" },
  voicemail: { label: "Voicemail", color: "bg-slate-400", svgColor: "#94a3b8" },
  "no-answer": { label: "No Answer", color: "bg-slate-300", svgColor: "#cbd5e1" },
  "not-interested": { label: "Not Interested", color: "bg-red-400", svgColor: "#f87171" },
};

export default function AnalyticsPage() {
  const { callLogs } = useCallerStore();
  const { leads } = useLeadStore();

  // Compute outcome breakdown
  const outcomeCounts = callLogs.reduce(
    (acc, log) => {
      acc[log.outcome] = (acc[log.outcome] ?? 0) + 1;
      return acc;
    },
    {} as Record<CallOutcome, number>
  );

  const totalCalls = callLogs.length;
  const booked = outcomeCounts["booked"] ?? 0;
  const interested = (outcomeCounts["interested"] ?? 0) + booked;
  const conversionRate =
    totalCalls > 0 ? ((booked / totalCalls) * 100).toFixed(1) : "0.0";
  const contactRate =
    totalCalls > 0 ? ((interested / totalCalls) * 100).toFixed(1) : "0.0";

  // Avg call duration
  const logsWithDuration = callLogs.filter((l) => l.durationSeconds);
  const avgDuration =
    logsWithDuration.length > 0
      ? Math.round(
          logsWithDuration.reduce((s, l) => s + (l.durationSeconds ?? 0), 0) /
            logsWithDuration.length
        )
      : 0;

  // State breakdown
  const stateCount = leads.reduce(
    (acc, l) => {
      acc[l.state] = (acc[l.state] ?? 0) + 1;
      return acc;
    },
    {} as Record<string, number>
  );
  const topStates = Object.entries(stateCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);
  const maxStateCount = topStates[0]?.[1] ?? 1;

  // Outcome segments for donut
  const donutSegments = (Object.keys(OUTCOME_CONFIG) as CallOutcome[])
    .map((k) => ({
      label: OUTCOME_CONFIG[k].label,
      value: outcomeCounts[k] ?? 0,
      color: OUTCOME_CONFIG[k].svgColor,
    }))
    .filter((s) => s.value > 0);

  // Outcome bar data
  const outcomeBarData = (Object.keys(OUTCOME_CONFIG) as CallOutcome[]).map(
    (k) => ({
      label: OUTCOME_CONFIG[k].label,
      value: outcomeCounts[k] ?? 0,
      color: OUTCOME_CONFIG[k].color,
    })
  );
  const maxOutcomeCount =
    Math.max(...outcomeBarData.map((d) => d.value), 1);

  return (
    <div>
      <TopBar
        title="Analytics"
        subtitle="Session performance metrics"
      />
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* KPI row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Calls"
            value={totalCalls}
            icon={Phone}
            iconColor="text-indigo-600"
            iconBg="bg-indigo-50"
          />
          <StatsCard
            title="Demos Booked"
            value={booked}
            icon={Calendar}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
          />
          <StatsCard
            title="Booking Rate"
            value={`${conversionRate}%`}
            icon={Target}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
          />
          <StatsCard
            title="Contact Rate"
            value={`${contactRate}%`}
            icon={TrendingUp}
            iconColor="text-blue-600"
            iconBg="bg-blue-50"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Call outcomes donut */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900 mb-4">
              Call Outcomes
            </h3>
            {totalCalls === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-slate-300">
                <BarChart3 size={32} className="mb-2" />
                <p className="text-sm">No calls logged yet</p>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="relative flex-shrink-0">
                  <DonutChart segments={donutSegments} size={120} />
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-xl font-bold text-slate-900">
                      {totalCalls}
                    </div>
                    <div className="text-xs text-slate-400">calls</div>
                  </div>
                </div>
                <div className="flex-1 space-y-1.5">
                  {donutSegments.map((seg) => (
                    <div
                      key={seg.label}
                      className="flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-1.5">
                        <div
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ background: seg.color }}
                        />
                        <span className="text-xs text-slate-600">
                          {seg.label}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-slate-900">
                        {seg.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Outcome breakdown bars */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900 mb-4">
              Outcomes Breakdown
            </h3>
            <BarChart data={outcomeBarData} maxValue={maxOutcomeCount} />

            {/* Avg duration */}
            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
              <Clock size={14} className="text-slate-400" />
              <span className="text-sm text-slate-500">Avg call duration:</span>
              <span className="text-sm font-semibold text-slate-900">
                {avgDuration > 0
                  ? `${Math.floor(avgDuration / 60)}m ${avgDuration % 60}s`
                  : "—"}
              </span>
            </div>
          </div>

          {/* Leads by state */}
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900 mb-4">
              Leads by State
            </h3>
            {topStates.length > 0 ? (
              <BarChart
                data={topStates.map(([state, count]) => ({
                  label: state,
                  value: count,
                  color: "bg-indigo-400",
                }))}
                maxValue={maxStateCount}
              />
            ) : (
              <div className="text-center py-8 text-slate-300 text-sm">
                No leads loaded
              </div>
            )}

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-3">
              <Users size={14} className="text-slate-400" />
              <span className="text-sm text-slate-500">Total leads:</span>
              <span className="text-sm font-semibold text-slate-900">
                {leads.length}
              </span>
            </div>
          </div>
        </div>

        {/* Call log table */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Call History</h3>
            <span className="text-xs text-slate-400">{callLogs.length} entries</span>
          </div>

          {callLogs.length === 0 ? (
            <div className="py-12 text-center">
              <Phone size={28} className="text-slate-300 mx-auto mb-2" />
              <p className="text-slate-400 text-sm">
                No call history yet. Start calling from the{" "}
                <a href="/caller" className="text-indigo-600 hover:underline">
                  Caller Workspace
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Business
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Outcome
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Duration
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Notes
                    </th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                      Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {callLogs.map((log) => {
                    const cfg = OUTCOME_CONFIG[log.outcome];
                    return (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="px-5 py-3 font-medium text-slate-900">
                          {log.leadName}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={cn(
                              "text-xs px-2 py-1 rounded-full font-semibold text-white",
                              cfg.color
                            )}
                          >
                            {cfg.label}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-500 font-mono text-xs">
                          {log.durationSeconds
                            ? `${Math.floor(log.durationSeconds / 60)}m ${log.durationSeconds % 60}s`
                            : "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-500 max-w-xs truncate">
                          {log.notes || "—"}
                        </td>
                        <td className="px-4 py-3 text-slate-400 text-xs">
                          {new Date(log.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

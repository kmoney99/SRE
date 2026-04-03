"use client";

import { useState } from "react";
import {
  Circle,
  Phone,
  ThumbsUp,
  Calendar,
  CheckCircle2,
  XCircle,
  GripVertical,
} from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { useCallerStore } from "@/store/useCallerStore";
import { useLeadStore } from "@/store/useLeadStore";
import { cn } from "@/lib/utils";
import type { Lead, PipelineStage } from "@/types";

const STAGES: {
  id: PipelineStage;
  label: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}[] = [
  {
    id: "new",
    label: "New",
    icon: Circle,
    color: "text-slate-600",
    bg: "bg-slate-100",
  },
  {
    id: "contacted",
    label: "Contacted",
    icon: Phone,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    id: "interested",
    label: "Interested",
    icon: ThumbsUp,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },
  {
    id: "demo-scheduled",
    label: "Demo Scheduled",
    icon: Calendar,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    id: "closed-won",
    label: "Closed Won",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    id: "closed-lost",
    label: "Closed Lost",
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-50",
  },
];

// Derive pipeline state from call logs
function usePipeline() {
  const { callLogs } = useCallerStore();
  const { leads } = useLeadStore();

  // Map lead id → stage based on most recent outcome
  const stageMap: Record<string, PipelineStage> = {};
  [...callLogs].reverse().forEach((log) => {
    if (!stageMap[log.leadId]) {
      if (log.outcome === "booked") stageMap[log.leadId] = "demo-scheduled";
      else if (log.outcome === "interested") stageMap[log.leadId] = "interested";
      else if (
        log.outcome === "voicemail" ||
        log.outcome === "no-answer" ||
        log.outcome === "callback"
      )
        stageMap[log.leadId] = "contacted";
      else if (log.outcome === "not-interested")
        stageMap[log.leadId] = "closed-lost";
    }
  });

  // Only show leads that have been contacted or are in queue
  const pipelineLeads = leads.filter(
    (l) => stageMap[l.id] !== undefined
  );

  return { stageMap, pipelineLeads };
}

export default function PipelinePage() {
  const { stageMap, pipelineLeads } = usePipeline();
  const { leads } = useLeadStore();

  const getLeadsForStage = (stage: PipelineStage): Lead[] => {
    if (stage === "new") {
      // New = leads not yet contacted
      return leads
        .filter((l) => !stageMap[l.id])
        .slice(0, 8);
    }
    return pipelineLeads.filter((l) => stageMap[l.id] === stage);
  };

  return (
    <div>
      <TopBar
        title="Pipeline"
        subtitle="Track leads through your outreach funnel"
      />
      <div className="p-6">
        {/* Kanban board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {STAGES.map((stage) => {
            const stageLeads = getLeadsForStage(stage.id);
            const Icon = stage.icon;

            return (
              <div
                key={stage.id}
                className="flex-shrink-0 w-64 bg-white rounded-xl border border-slate-200 flex flex-col max-h-[calc(100vh-160px)]"
              >
                {/* Column header */}
                <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={cn("p-1.5 rounded-md", stage.bg)}>
                      <Icon size={13} className={stage.color} />
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {stage.label}
                    </span>
                  </div>
                  <span className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-semibold">
                    {stageLeads.length}
                  </span>
                </div>

                {/* Cards */}
                <div className="flex-1 overflow-y-auto p-3 space-y-2 scrollbar-thin">
                  {stageLeads.length === 0 ? (
                    <div className="text-center py-6 text-slate-300 text-xs">
                      No leads here yet
                    </div>
                  ) : (
                    stageLeads.map((lead) => (
                      <PipelineCard key={lead.id} lead={lead} />
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function PipelineCard({ lead }: { lead: Lead }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-3 hover:border-indigo-300 hover:shadow-sm transition-all cursor-pointer group">
      <div className="flex items-start gap-2">
        <GripVertical
          size={13}
          className="text-slate-300 mt-0.5 flex-shrink-0 group-hover:text-slate-400"
        />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-medium text-slate-900 truncate">
            {lead.name}
          </div>
          <div className="text-xs text-slate-400 mt-0.5">
            {lead.city}, {lead.state}
          </div>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-xs text-amber-600 font-medium">
              ★ {lead.rating}
            </span>
            <span className="text-xs text-slate-300">·</span>
            <a
              href={`tel:${lead.phone}`}
              className="text-xs text-slate-400 hover:text-indigo-600 font-mono"
              onClick={(e) => e.stopPropagation()}
            >
              {lead.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { create } from "zustand";
import type { Lead, CallLog, CallbackEntry, CallOutcome } from "@/types";
import { mockLeads } from "@/lib/mock-data";

interface CallerStore {
  // Queue
  queue: Lead[];
  addToQueue: (lead: Lead) => void;
  removeFromQueue: (leadId: string) => void;
  reorderQueue: (leads: Lead[]) => void;

  // Active call
  activeCallLeadId: string | null;
  callStartTime: Date | null;
  isInCall: boolean;
  startCall: (leadId: string) => void;
  endCall: () => void;

  // Call logs
  callLogs: CallLog[];
  logOutcome: (
    leadId: string,
    leadName: string,
    outcome: CallOutcome,
    notes: string,
    durationSeconds?: number
  ) => void;

  // Callbacks
  callbacks: CallbackEntry[];
  scheduleCallback: (
    entry: Omit<CallbackEntry, "id" | "createdAt">
  ) => void;
  removeCallback: (id: string) => void;
}

export const useCallerStore = create<CallerStore>((set, get) => ({
  // Initialize queue with first 8 mock leads
  queue: mockLeads.slice(0, 8),

  addToQueue: (lead) =>
    set((s) => {
      if (s.queue.find((l) => l.id === lead.id)) return s; // no duplicates
      return { queue: [...s.queue, { ...lead, addedToQueue: true }] };
    }),

  removeFromQueue: (leadId) =>
    set((s) => ({ queue: s.queue.filter((l) => l.id !== leadId) })),

  reorderQueue: (leads) => set({ queue: leads }),

  // Active call
  activeCallLeadId: null,
  callStartTime: null,
  isInCall: false,

  startCall: (leadId) =>
    set({ activeCallLeadId: leadId, callStartTime: new Date(), isInCall: true }),

  endCall: () =>
    set({ activeCallLeadId: null, callStartTime: null, isInCall: false }),

  // Call logs
  callLogs: [],

  logOutcome: (leadId, leadName, outcome, notes, durationSeconds) =>
    set((s) => ({
      callLogs: [
        {
          id: crypto.randomUUID(),
          leadId,
          leadName,
          outcome,
          notes,
          timestamp: new Date(),
          durationSeconds,
        },
        ...s.callLogs,
      ],
    })),

  // Callbacks
  callbacks: [],

  scheduleCallback: (entry) =>
    set((s) => ({
      callbacks: [
        {
          ...entry,
          id: crypto.randomUUID(),
          createdAt: new Date(),
        },
        ...s.callbacks,
      ].sort(
        (a, b) =>
          new Date(a.scheduledFor).getTime() -
          new Date(b.scheduledFor).getTime()
      ),
    })),

  removeCallback: (id) =>
    set((s) => ({ callbacks: s.callbacks.filter((c) => c.id !== id) })),
}));

"use client";

import { notFound } from "next/navigation";
import { TopBar } from "@/components/layout/TopBar";
import { LeadDetailCard } from "@/components/leads/LeadDetailCard";
import { mockLeads } from "@/lib/mock-data";
import { use } from "react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function LeadDetailPage({ params }: PageProps) {
  const { id } = use(params);

  // In production: fetch from database or Google Places API
  // For mock: find from our 20-lead dataset
  const lead = mockLeads.find((l) => l.id === id);

  if (!lead) {
    notFound();
  }

  return (
    <div>
      <TopBar
        title={lead.name}
        subtitle={`${lead.city}, ${lead.state} · ${lead.rating}★ · ${lead.reviewCount} reviews`}
      />
      <div className="p-6 max-w-3xl mx-auto">
        <LeadDetailCard lead={lead} />
      </div>
    </div>
  );
}

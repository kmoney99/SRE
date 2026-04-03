"use client";

import { TopBar } from "@/components/layout/TopBar";
import { CallerWorkspace } from "@/components/caller/CallerWorkspace";

export default function CallerPage() {
  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <TopBar
        title="Caller Workspace"
        subtitle="AI-personalized scripts from real Google reviews"
      />
      {/* Full-height workspace below the top bar */}
      <div className="flex-1 overflow-hidden">
        <CallerWorkspace />
      </div>
    </div>
  );
}

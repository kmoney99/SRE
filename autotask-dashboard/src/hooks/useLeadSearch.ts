"use client";

import { useEffect, useRef } from "react";
import { useLeadStore } from "@/store/useLeadStore";

/**
 * Debounced search hook — triggers runSearch after 400ms idle.
 * Call this in the LeadSearch component to auto-search on input change.
 */
export function useLeadSearch() {
  const { searchParams, runSearch } = useLeadStore();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      runSearch();
    }, 400);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [searchParams, runSearch]);
}

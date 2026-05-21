"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { trackEvent } from "@/lib/analytics/track";

export function AnalyticsProvider() {
  const pathname = usePathname();

  useEffect(() => {
    void trackEvent({ type: "page_view", path: pathname });
  }, [pathname]);

  return null;
}


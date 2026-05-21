import type { AnalyticsEvent } from "@/types/content";

export async function trackEvent(event: AnalyticsEvent) {
  const endpoint =
    process.env.NEXT_PUBLIC_ANALYTICS_ENDPOINT ||
    (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "" : "/api/analytics");

  if (!endpoint || typeof window === "undefined") {
    return;
  }

  try {
    await fetch(endpoint, {
      method: "POST",
      headers: {
        "content-type": "application/json"
      },
      body: JSON.stringify({
        ...event,
        referrer: document.referrer,
        userAgent: navigator.userAgent
      }),
      keepalive: true
    });
  } catch {
    // Analytics should never interrupt the portfolio experience.
  }
}

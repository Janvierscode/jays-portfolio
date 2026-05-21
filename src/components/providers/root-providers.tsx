"use client";

import { Toaster } from "sonner";
import type { ReactNode } from "react";

import { AnalyticsProvider } from "@/components/providers/analytics-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";

export function RootProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <AnalyticsProvider />
      <Toaster richColors position="bottom-right" closeButton />
    </ThemeProvider>
  );
}

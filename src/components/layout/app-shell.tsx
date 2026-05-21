"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { ChatWidget } from "@/components/chat/chat-widget";
import { CommandPalette } from "@/components/command/command-palette";
import { CustomCursor } from "@/components/layout/custom-cursor";
import { SiteHeader } from "@/components/layout/site-header";
import type { PortfolioData } from "@/types/content";

export function AppShell({
  data,
  children
}: {
  data: PortfolioData;
  children: ReactNode;
}) {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <>
      <div className="noise-overlay" />
      <CustomCursor />
      <SiteHeader onCommand={() => setCommandOpen(true)} />
      <CommandPalette
        data={data}
        open={commandOpen}
        onOpenChange={setCommandOpen}
      />
      {children}
      <ChatWidget data={data} />
    </>
  );
}

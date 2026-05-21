"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, Menu, Sparkles } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils/cn";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function SiteHeader({ onCommand }: { onCommand: () => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/40 bg-background/55 backdrop-blur-2xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="Home">
          <span className="grid size-9 place-items-center rounded-md border border-primary/30 bg-primary/10 shadow-[0_0_35px_hsl(var(--primary)/0.16)]">
            <Sparkles className="size-4 text-primary" />
          </span>
          <span className="hidden text-sm font-semibold tracking-normal sm:block">
            {siteConfig.owner}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border/60 bg-background/50 p-1 md:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground",
                pathname === item.href && "bg-muted text-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={onCommand}
            aria-label="Open command palette"
          >
            <Command className="size-4" />
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={open}
          >
            <Menu className="size-4" />
          </Button>
        </div>
      </div>

      {open ? (
        <nav className="section-shell grid gap-2 pb-4 md:hidden">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-md border border-border/60 bg-card/70 px-4 py-3 text-sm text-muted-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}


import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { siteConfig } from "@/config/site";
import type { ContactProfile } from "@/types/content";

export function SiteFooter({ contact }: { contact: ContactProfile }) {
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Elite dynamic portfolio</p>
          <p className="mt-2 max-w-xl text-balance text-2xl font-semibold">
            Built for ambitious products, sharp teams, and memorable first impressions.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {contact.socialLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-2 rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {link.label}
              <ArrowUpRight className="size-3.5" />
            </Link>
          ))}
        </div>
      </div>
      <div className="section-shell mt-8 flex flex-col gap-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>(c) {new Date().getFullYear()} {siteConfig.owner}. All rights reserved.</span>
        <span>{contact.location} - {contact.timezone}</span>
      </div>
    </footer>
  );
}

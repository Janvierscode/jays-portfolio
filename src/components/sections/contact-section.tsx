"use client";

import { CalendarDays, Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { useState, type ComponentType } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { AnimatedSection } from "@/components/sections/animated-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics/track";
import type { ContactProfile } from "@/types/content";

const contactSchema = z.object({
  name: z.string().min(2, "Add your name."),
  email: z.string().email("Add a valid email."),
  budget: z.string().optional(),
  message: z.string().min(12, "Share a little more detail.")
});

export function ContactSection({ contact }: { contact: ContactProfile }) {
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(formData: FormData) {
    const parsed = contactSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      budget: formData.get("budget"),
      message: formData.get("message")
    });

    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message || "Please check the form.");
      return;
    }

    setSubmitting(true);
    try {
      const endpoint =
        process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ||
        (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "" : "/api/contact");
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(parsed.data)
        });

        if (!response.ok) throw new Error("Contact endpoint failed");
      }

      await trackEvent({ type: "contact_submit", path: window.location.pathname });
      toast.success(
        endpoint
          ? "Message sent. I will get back to you soon."
          : "Static mode: connect NEXT_PUBLIC_CONTACT_ENDPOINT to send this form."
      );
    } catch {
      toast.error("I could not send the message. Email is still available below.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatedSection id="contact" className="scroll-mt-20 pb-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Contact"
          title="Bring the ambitious brief. I will bring the systems, taste, and shipping energy."
          description="Use the form for product builds, AI integrations, premium portfolios, design systems, dashboards, or advisory work."
        />

        <div className="grid gap-6 lg:grid-cols-[0.55fr_0.45fr]">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void onSubmit(new FormData(event.currentTarget));
            }}
            className="glass-panel grid gap-5 rounded-xl p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your name" autoComplete="name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="budget">Budget / timeline</Label>
              <Input id="budget" name="budget" placeholder="Example: 6-week sprint, startup budget" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Project brief</Label>
              <Textarea id="message" name="message" placeholder="What are you building, who is it for, and what outcome matters?" />
            </div>
            <Button type="submit" size="lg" disabled={submitting}>
              <Send className="size-4" />
              {submitting ? "Sending..." : "Send brief"}
            </Button>
          </form>

          <aside className="grid gap-4">
            <InfoCard icon={Mail} title="Email" value={contact.email} href={`mailto:${contact.email}`} />
            <InfoCard icon={CalendarDays} title="Calendar" value="Book a focused intro call" href={contact.calendarUrl} />
            <InfoCard icon={MapPin} title="Location" value={`${contact.location} - ${contact.timezone}`} />
            <InfoCard icon={ShieldCheck} title="Availability" value={contact.availability} />
          </aside>
        </div>
      </div>
    </AnimatedSection>
  );
}

function InfoCard({
  icon: Icon,
  title,
  value,
  href
}: {
  icon: ComponentType<{ className?: string }>;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="rounded-xl border border-border/70 bg-card/55 p-5 transition-colors hover:border-primary/50">
      <Icon className="size-5 text-primary" />
      <p className="mt-4 text-sm text-muted-foreground">{title}</p>
      <p className="mt-1 font-medium">{value}</p>
    </div>
  );

  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
}

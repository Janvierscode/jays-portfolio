"use client";

import { Activity, Bot, MousePointerClick, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type AnalyticsRow = {
  id: string;
  type: string;
  path: string;
  label?: string | null;
  created_at: string;
};

const demoRows: AnalyticsRow[] = [
  { id: "1", type: "page_view", path: "/", created_at: "2026-05-14" },
  { id: "2", type: "project_view", path: "/projects/aurora-command", created_at: "2026-05-15" },
  { id: "3", type: "chat_opened", path: "/", created_at: "2026-05-16" },
  { id: "4", type: "cta_click", path: "/", created_at: "2026-05-17" },
  { id: "5", type: "page_view", path: "/blog", created_at: "2026-05-18" },
  { id: "6", type: "contact_submit", path: "/#contact", created_at: "2026-05-19" }
];

export function AnalyticsPanel() {
  const [rows, setRows] = useState<AnalyticsRow[]>(demoRows);

  useEffect(() => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    supabase
      .from("analytics_events")
      .select("id, type, path, label, created_at")
      .order("created_at", { ascending: false })
      .limit(250)
      .then(({ data }) => {
        if (data?.length) {
          setRows(data as AnalyticsRow[]);
        }
      });
  }, []);

  const chartData = useMemo(() => {
    const grouped = rows.reduce<Record<string, number>>((acc, row) => {
      const day = row.created_at.slice(0, 10);
      acc[day] = (acc[day] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([date, visits]) => ({ date, visits }));
  }, [rows]);

  const cards = [
    { label: "Events", value: rows.length, icon: Activity },
    { label: "Page views", value: rows.filter((row) => row.type === "page_view").length, icon: Users },
    { label: "Chat opens", value: rows.filter((row) => row.type === "chat_opened").length, icon: Bot },
    { label: "CTA clicks", value: rows.filter((row) => row.type === "cta_click").length, icon: MousePointerClick }
  ];

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-4">
        {cards.map((card) => (
          <article key={card.label} className="rounded-xl border border-border/70 bg-card/55 p-5">
            <card.icon className="size-5 text-primary" />
            <div className="mt-4 text-3xl font-semibold">{card.value}</div>
            <p className="mt-1 text-sm text-muted-foreground">{card.label}</p>
          </article>
        ))}
      </div>

      <section className="rounded-xl border border-border/70 bg-card/55 p-5">
        <h2 className="text-lg font-semibold">Engagement trend</h2>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="visits" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
              <YAxis stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{
                  background: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 8
                }}
              />
              <Area type="monotone" dataKey="visits" stroke="hsl(var(--primary))" fill="url(#visits)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}


import { NextResponse } from "next/server";
import { z } from "zod";

import { getClientIp, isRateLimited } from "@/lib/rate-limit";
import { getSupabaseAdminClient } from "@/lib/supabase/client";

export const runtime = "nodejs";

const analyticsSchema = z.object({
  type: z.enum(["page_view", "cta_click", "chat_opened", "contact_submit", "project_view"]),
  path: z.string().min(1).max(500),
  label: z.string().max(200).optional(),
  referrer: z.string().max(500).optional(),
  userAgent: z.string().max(500).optional()
});

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(`analytics:${ip}`, 120)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = analyticsSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const supabase = getSupabaseAdminClient();

  if (supabase) {
    await supabase.from("analytics_events").insert({
      type: parsed.data.type,
      path: parsed.data.path,
      label: parsed.data.label,
      referrer: parsed.data.referrer,
      user_agent: parsed.data.userAgent
    });
  }

  return NextResponse.json({ ok: true });
}

import { initializeApp } from "firebase-admin/app";
import { onRequest } from "firebase-functions/v2/https";
import { createClient } from "@supabase/supabase-js";
import OpenAI from "openai";
import { z } from "zod";

initializeApp();

const requestLog = new Map<string, { count: number; resetAt: number }>();

const chatSchema = z.object({
  message: z.string().min(2).max(1000),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(4000)
      })
    )
    .max(10)
    .optional(),
  portfolioContext: z.string().max(50000).optional()
});

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  budget: z.string().max(200).optional(),
  message: z.string().min(12).max(4000)
});

const analyticsSchema = z.object({
  type: z.enum(["page_view", "cta_click", "chat_opened", "contact_submit", "project_view"]),
  path: z.string().min(1).max(500),
  label: z.string().max(200).optional(),
  referrer: z.string().max(500).optional(),
  userAgent: z.string().max(500).optional()
});

type HttpRequest = {
  headers: Record<string, string | string[] | undefined>;
  method: string;
  body: unknown;
  ip?: string;
};

type HttpResponse = {
  set: (field: string, value: string) => void;
  status: (code: number) => HttpResponse;
  json: (body: unknown) => void;
  send: (body: string) => void;
};

function cors(req: HttpRequest, res: HttpResponse) {
  const allowed = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);
  const rawOrigin = req.headers.origin;
  const origin = Array.isArray(rawOrigin) ? rawOrigin[0] || "" : rawOrigin || "";

  if (!allowed.length || allowed.includes(origin)) {
    res.set("Access-Control-Allow-Origin", origin || "*");
  }
  res.set("Vary", "Origin");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
}

function isRateLimited(req: HttpRequest, max = 30) {
  const key =
    String(req.headers["x-forwarded-for"] || req.ip || "unknown")
      .split(",")[0]
      .trim() || "unknown";
  const now = Date.now();
  const current = requestLog.get(key);

  if (!current || current.resetAt < now) {
    requestLog.set(key, { count: 1, resetAt: now + 60_000 });
    return false;
  }

  current.count += 1;
  return current.count > max;
}

function supabaseAdmin() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    return null;
  }

  return createClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false
    }
  });
}

async function loadPortfolioContext() {
  const supabase = supabaseAdmin();
  if (!supabase) {
    return "";
  }

  const resources = [
    "projects",
    "experiences",
    "skills",
    "certifications",
    "testimonials",
    "blog_posts",
    "achievements",
    "timeline_events",
    "contact_profiles",
    "chatbot_knowledge"
  ];

  const results = await Promise.all(
    resources.map(async (resource) => {
      const { data } = await supabase
        .from(resource)
        .select("title, slug, data")
        .eq("published", true)
        .order("sort_order", { ascending: true })
        .limit(30);

      return `${resource}:\n${JSON.stringify(data || []).slice(0, 12000)}`;
    })
  );

  return results.join("\n\n");
}

export const chat = onRequest(
  { cors: false, timeoutSeconds: 60, memory: "512MiB", secrets: ["OPENAI_API_KEY", "SUPABASE_SERVICE_ROLE_KEY"] },
  async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (isRateLimited(req, 20)) {
    res.status(429).json({ error: "Too many requests" });
    return;
  }

  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  if (!process.env.OPENAI_API_KEY) {
    res.status(500).json({ error: "OPENAI_API_KEY is not configured" });
    return;
  }

  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const model = process.env.OPENAI_MODEL || "gpt-5.5";
  const databaseContext = await loadPortfolioContext();
  const portfolioContext = [parsed.data.portfolioContext, databaseContext]
    .filter(Boolean)
    .join("\n\n");

  const response = await openai.responses.create({
    model,
    input: [
      {
        role: "system",
        content:
          "You are a polished portfolio assistant. Answer recruiters, clients, founders, and investors using only the provided portfolio context. Be concise, warm, specific, and honest. If information is missing, say what is not available and suggest contacting the portfolio owner."
      },
      ...((parsed.data.history || []).map((message) => ({
        role: message.role,
        content: message.content
      })) as Array<{ role: "user" | "assistant"; content: string }>),
      {
        role: "user",
        content: `Portfolio context:\n${portfolioContext}\n\nVisitor question:\n${parsed.data.message}`
      }
    ],
    text: {
      verbosity: "low"
    }
  });

  res.json({
    answer: response.output_text || "I could not generate an answer from the available context."
  });
  }
);

export const contact = onRequest(
  { cors: false, timeoutSeconds: 30, secrets: ["SUPABASE_SERVICE_ROLE_KEY"] },
  async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (isRateLimited(req, 8)) {
    res.status(429).json({ error: "Too many requests" });
    return;
  }

  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const supabase = supabaseAdmin();
  if (supabase) {
    await supabase.from("contact_messages").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      budget: parsed.data.budget,
      message: parsed.data.message
    });
  }

  res.json({ ok: true });
  }
);

export const analytics = onRequest(
  { cors: false, timeoutSeconds: 20, secrets: ["SUPABASE_SERVICE_ROLE_KEY"] },
  async (req, res) => {
  cors(req, res);
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (isRateLimited(req, 120)) {
    res.status(429).json({ error: "Too many requests" });
    return;
  }

  const parsed = analyticsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }

  const supabase = supabaseAdmin();
  if (supabase) {
    await supabase.from("analytics_events").insert({
      type: parsed.data.type,
      path: parsed.data.path,
      label: parsed.data.label,
      referrer: parsed.data.referrer,
      user_agent: parsed.data.userAgent
    });
  }

  res.json({ ok: true });
  }
);

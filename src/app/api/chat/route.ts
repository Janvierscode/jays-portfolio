import { NextResponse } from "next/server";
import { z } from "zod";

import { getPortfolioData } from "@/lib/content/get-portfolio-data";
import { buildKnowledgeText, searchPortfolioData } from "@/lib/content/search";
import { getClientIp, isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";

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

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(`chat:${ip}`, 20)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = chatSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const data = await getPortfolioData();
  const relevant = searchPortfolioData(data, parsed.data.message)
    .map((match) => `${match.type}: ${match.title}\n${match.text}`)
    .join("\n\n");
  const portfolioContext = [
    parsed.data.portfolioContext,
    buildKnowledgeText(data),
    relevant
  ]
    .filter(Boolean)
    .join("\n\n")
    .slice(0, 60000);

  if (!process.env.OPENAI_API_KEY) {
    const fallback = relevant
      ? `I can answer from the local portfolio data right now:\n\n${relevant
          .split("\n\n")
          .slice(0, 5)
          .map((item) => `- ${item.split("\n")[0]}`)
          .join("\n")}\n\nAdd \`OPENAI_API_KEY\` to enable the full OpenAI-powered assistant.`
      : `I do not have enough configured AI context yet. The best contact path is ${data.contact.email}.`;

    return NextResponse.json({ answer: fallback });
  }

  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-5.5",
      input: [
        {
          role: "system",
          content:
            "You are a polished portfolio assistant for recruiters, clients, founders, investors, and technical teams. Answer using only the provided portfolio context. Be concise, specific, natural, and honest. If a fact is missing, say so and suggest contacting the portfolio owner."
        },
        ...(parsed.data.history || []).map((message) => ({
          role: message.role,
          content: message.content
        })),
        {
          role: "user",
          content: `Portfolio context:\n${portfolioContext}\n\nVisitor question:\n${parsed.data.message}`
        }
      ],
      text: {
        verbosity: "low"
      }
    })
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "OpenAI request failed" },
      { status: response.status }
    );
  }

  const payload = (await response.json()) as {
    output_text?: string;
    output?: Array<{
      content?: Array<{ text?: string }>;
    }>;
  };

  const answer =
    payload.output_text ||
    payload.output
      ?.flatMap((item) => item.content || [])
      .map((item) => item.text || "")
      .join("") ||
    "I could not generate an answer from the available context.";

  return NextResponse.json({ answer });
}

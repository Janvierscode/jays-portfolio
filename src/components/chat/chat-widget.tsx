"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, CornerDownLeft, Loader2, MessageSquare, Sparkles, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics/track";
import { buildKnowledgeText, searchPortfolioData } from "@/lib/content/search";
import type { PortfolioData } from "@/types/content";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "What AI projects has he built?",
  "What technologies does he use?",
  "How can I contact him?",
  "Summarize his strongest experience."
];

export function ChatWidget({ data }: { data: PortfolioData }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi, I am the portfolio assistant. Ask me about projects, skills, experience, availability, or how to get in touch."
    }
  ]);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const knowledge = useMemo(() => buildKnowledgeText(data), [data]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      const isEditable =
        target instanceof HTMLElement &&
        Boolean(target.closest("input, textarea, select, [contenteditable='true']"));

      if (isEditable || event.key.toLowerCase() !== "a") return;
      setOpen(true);
      setTimeout(() => inputRef.current?.focus(), 250);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  async function revealAssistant(content: string) {
    const chunks = content.split(/(\s+)/);
    setMessages((current) => [...current, { role: "assistant", content: "" }]);

    for (let index = 0; index < chunks.length; index += 1) {
      await new Promise((resolve) => setTimeout(resolve, index < 12 ? 16 : 8));
      setMessages((current) => {
        const next = [...current];
        const last = next[next.length - 1];
        if (last?.role === "assistant") {
          next[next.length - 1] = {
            ...last,
            content: chunks.slice(0, index + 1).join("")
          };
        }
        return next;
      });
    }
  }

  async function submit(question = input) {
    const clean = question.trim();
    if (!clean || loading) return;

    setInput("");
    setMessages((current) => [...current, { role: "user", content: clean }]);
    setLoading(true);

    try {
      const endpoint =
        process.env.NEXT_PUBLIC_CHAT_ENDPOINT ||
        (process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" ? "" : "/api/chat");
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            message: clean,
            history: messages.slice(-8),
            portfolioContext: knowledge
          })
        });

        if (!response.ok) {
          throw new Error("Chat endpoint failed");
        }

        const payload = (await response.json()) as { answer?: string };
        setLoading(false);
        await revealAssistant(
          payload.answer ||
            "I found the portfolio data, but the assistant endpoint returned an empty answer."
        );
      } else {
        const matches = searchPortfolioData(data, clean);
        const fallback =
          matches.length > 0
            ? `Here is what I can answer from the local portfolio data:\n\n${matches
                .map((match) => `- **${match.title}** (${match.type})`)
                .join("\n")}\n\nConnect \`NEXT_PUBLIC_CHAT_ENDPOINT\` to enable full OpenAI-powered responses.`
            : `I can answer from the local portfolio seed data right now. Connect \`NEXT_PUBLIC_CHAT_ENDPOINT\` for the full OpenAI assistant. The best contact path is ${data.contact.email}.`;

        setLoading(false);
        await revealAssistant(fallback);
      }
    } catch {
      setLoading(false);
      await revealAssistant(
        "I could not reach the AI endpoint. The portfolio still works in static mode; check the deployment guide for the Firebase Function setup."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Button
        className="fixed bottom-5 right-5 z-50 rounded-full shadow-2xl max-sm:size-12 max-sm:p-0"
        size="lg"
        variant="magnetic"
        onClick={() => {
          setOpen(true);
          void trackEvent({ type: "chat_opened", path: window.location.pathname });
          setTimeout(() => inputRef.current?.focus(), 250);
        }}
      >
        <MessageSquare className="size-4" />
        <span className="max-sm:sr-only">Ask AI</span>
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed bottom-24 right-4 z-50 flex h-[min(720px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-xl border border-border/70 bg-popover/92 shadow-2xl backdrop-blur-2xl"
            aria-label="AI portfolio assistant"
          >
            <header className="flex items-center justify-between border-b border-border/70 p-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-md bg-primary/12 text-primary">
                  <Bot className="size-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold">Portfolio AI</h2>
                  <p className="text-xs text-muted-foreground">Context-aware assistant</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)}>
                <X className="size-4" />
                <span className="sr-only">Close assistant</span>
              </Button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={
                    message.role === "user"
                      ? "ml-auto max-w-[86%] rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground"
                      : "max-w-[92%] rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-sm"
                  }
                >
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children }) => <p className="leading-relaxed">{children}</p>,
                      ul: ({ children }) => <ul className="ml-4 list-disc space-y-1">{children}</ul>,
                      code: ({ children }) => (
                        <code className="rounded bg-background/70 px-1 py-0.5 text-xs">
                          {children}
                        </code>
                      )
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              ))}
              {loading ? (
                <div className="flex items-center gap-2 rounded-lg border border-border/70 bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                  <Loader2 className="size-4 animate-spin" />
                  Thinking through the portfolio context...
                </div>
              ) : null}
            </div>

            <div className="border-t border-border/70 p-4">
              <div className="mb-3 flex flex-wrap gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    className="rounded-full border border-border/70 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                    onClick={() => void submit(suggestion)}
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <form
                className="grid gap-2"
                onSubmit={(event) => {
                  event.preventDefault();
                  void submit();
                }}
              >
                <Textarea
                  ref={inputRef}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Ask about projects, stack, experience..."
                  className="min-h-20 resize-none"
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && !event.shiftKey) {
                      event.preventDefault();
                      void submit();
                    }
                  }}
                />
                <Button type="submit" disabled={loading || !input.trim()}>
                  <Sparkles className="size-4" />
                  Send
                  <CornerDownLeft className="ml-auto size-4 opacity-60" />
                </Button>
              </form>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}

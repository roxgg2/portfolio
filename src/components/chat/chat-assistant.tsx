"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, MessageSquare, Send, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/data/site";

type Message = { id: string; role: "user" | "assistant"; content: string };

const suggestions = [
  "What is Rohit's tech stack?",
  "Tell me about his experience",
  "What are his biggest achievements?",
  "How can I hire him?",
];

const greeting: Message = {
  id: "greeting",
  role: "assistant",
  content: `Hi — I'm ${siteConfig.shortName}'s portfolio assistant. Ask me about his experience, tech stack, projects, education or availability.`,
};

export function ChatAssistant() {
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>([greeting]);
  const [input, setInput] = React.useState("");
  const [pending, setPending] = React.useState(false);
  const listRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, pending]);

  React.useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const send = React.useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question || pending) return;

      const userMessage: Message = {
        id: `u-${Date.now()}`,
        role: "user",
        content: question,
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput("");
      setPending(true);

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: question }),
        });
        const data = (await response.json()) as { reply?: string };
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content:
              data.reply ??
              "I couldn't answer that one. Try asking about experience, skills, projects or contact details.",
          },
        ]);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            content:
              "I'm having trouble responding right now. You can reach Rohit directly at " +
              siteConfig.email,
          },
        ]);
      } finally {
        setPending(false);
      }
    },
    [pending],
  );

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close portfolio assistant" : "Open portfolio assistant"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.6, type: "spring", stiffness: 220, damping: 18 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        className="fixed bottom-6 right-6 z-50 grid size-14 place-items-center rounded-full bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--violet)))] text-white shadow-xl shadow-primary/30"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="size-5" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageSquare className="size-5" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
        {!open && (
          <span className="absolute -right-0.5 -top-0.5 flex size-3.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-3.5 rounded-full border-2 border-background bg-emerald-500" />
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.aside
            id="chat-panel"
            role="dialog"
            aria-label="Portfolio AI assistant"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong fixed bottom-24 right-4 z-50 flex h-[min(32rem,70vh)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl shadow-2xl sm:right-6"
          >
            <header className="flex items-center gap-3 border-b border-border p-4">
              <span className="grid size-10 place-items-center rounded-xl bg-[linear-gradient(135deg,hsl(var(--primary)),hsl(var(--violet)))] text-white">
                <Bot className="size-5" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Portfolio Assistant</p>
                <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Online · answers about Rohit
                </p>
              </div>
            </header>

            <div
              ref={listRef}
              className="no-scrollbar flex-1 space-y-3 overflow-y-auto p-4"
              aria-live="polite"
            >
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex",
                    message.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  <p
                    className={cn(
                      "max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
                      message.role === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm border border-border bg-background/80",
                    )}
                  >
                    {message.content}
                  </p>
                </motion.div>
              ))}

              {pending && (
                <div className="flex justify-start">
                  <p className="flex items-center gap-2 rounded-2xl rounded-bl-sm border border-border bg-background/80 px-3.5 py-2.5 text-[13px] text-muted-foreground">
                    <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
                    Thinking…
                  </p>
                </div>
              )}

              {messages.length === 1 && (
                <ul className="space-y-2 pt-2">
                  {suggestions.map((suggestion) => (
                    <li key={suggestion}>
                      <button
                        type="button"
                        onClick={() => send(suggestion)}
                        className="flex w-full items-center gap-2 rounded-xl border border-border bg-background/60 px-3 py-2 text-left text-[13px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                      >
                        <Sparkles className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                        {suggestion}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <form
              onSubmit={(event) => {
                event.preventDefault();
                void send(input);
              }}
              className="flex items-center gap-2 border-t border-border p-3"
            >
              <label htmlFor="chat-input" className="sr-only">
                Ask the portfolio assistant a question
              </label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about experience, stack, projects…"
                className="h-10 flex-1 rounded-xl border border-input bg-background/70 px-3 text-[13px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <Button
                type="submit"
                size="icon"
                variant="gradient"
                disabled={pending || !input.trim()}
                aria-label="Send message"
              >
                <Send className="size-4" aria-hidden="true" />
              </Button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

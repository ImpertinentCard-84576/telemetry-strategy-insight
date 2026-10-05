import { useEffect, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircleQuestion, Gauge, X } from "lucide-react";
import { Conversation, ConversationContent, ConversationScrollButton } from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import { PromptInput, PromptInputFooter, PromptInputSubmit, PromptInputTextarea } from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";

const suggestions = [
  "Which project had the biggest business impact?",
  "What tools did you use for the churn model?",
  "How did you cut executive reporting time?",
];

export function AskAssistant() {
  const [open, setOpen] = useState(false);
  const { messages, sendMessage, status, stop, error } = useChat({
    transport: new DefaultChatTransport({ api: "/api/ask" }),
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const busy = status === "submitted" || status === "streaming";
  const ask = (text: string) => {
    if (!text.trim() || busy) return;
    sendMessage({ text });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="ask-assistant"
        className="fixed bottom-5 right-5 z-[60] inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 bg-surface px-4 text-sm font-semibold text-white shadow-lg transition-colors hover:border-accent/50 focus-visible:ring-2 focus-visible:ring-accent"
      >
        {open ? <X className="h-4 w-4" /> : <MessageCircleQuestion className="h-4 w-4 text-accent" />}
        {open ? "Close" : "Ask about my projects"}
      </button>

      {open && (
        <div
          id="ask-assistant"
          role="dialog"
          aria-label="Ask about Kiran's case studies"
          className="fixed bottom-20 right-3 z-[60] flex h-[min(620px,calc(100dvh-7rem))] w-[calc(100%-1.5rem)] max-w-md flex-col overflow-hidden rounded-xl border border-white/12 bg-background shadow-2xl sm:right-5"
        >
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
            <span aria-hidden className="grid h-9 w-9 place-items-center rounded-md border border-accent/40 bg-accent/10">
              <Gauge className="h-4 w-4 text-accent" />
            </span>
            <div>
              <div className="font-display text-sm font-bold text-white">Pit Wall Assistant</div>
              <div className="text-[11px] text-white/55">Answers grounded in Kiran's case studies</div>
            </div>
          </div>

          <Conversation className="flex-1">
            <ConversationContent>
              {messages.length === 0 && (
                <div className="space-y-2">
                  <p className="text-sm text-white/70">Ask anything about my projects, tools, or results.</p>
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="block w-full rounded-md border border-white/10 px-3 py-2 text-left text-xs text-white/80 hover:border-accent/40 hover:text-white focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              {messages.map((m) => (
                <Message key={m.id} from={m.role}>
                  <MessageContent
                    className={
                      m.role === "user"
                        ? "!bg-primary !text-primary-foreground"
                        : "!bg-transparent text-white/90"
                    }
                  >
                    {m.parts.map((part, i) =>
                      part.type === "text" ? (
                        m.role === "assistant" ? (
                          <MessageResponse key={i}>{part.text}</MessageResponse>
                        ) : (
                          <span key={i}>{part.text}</span>
                        )
                      ) : null,
                    )}
                  </MessageContent>
                </Message>
              ))}
              {status === "submitted" && <Shimmer className="text-sm">Checking the race log…</Shimmer>}
              {error && <p role="alert" className="text-sm text-ferrari">{error.message || "Something went wrong. Please try again."}</p>}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t border-white/10 p-3">
            <PromptInput onSubmit={(msg) => ask(msg.text ?? "")}>
              <PromptInputTextarea autoFocus placeholder="e.g. What did the forecasting project achieve?" />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} onStop={stop} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import {
  ArrowUp,
  Image as ImageIcon,
  MessageCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/page-heading";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const prompts = [
  "What was that little place by the ocean?",
  "Show me a few moments from last summer",
  "What have I written about lately?",
];

function replyFor(message: string) {
  const text = message.toLowerCase();
  if (
    text.includes("ocean") ||
    text.includes("coast") ||
    text.includes("sea")
  ) {
    return "You have a few seaside moments saved, including a quiet coastal walk in Big Sur and a day at the shore in Santa Cruz. The Big Sur photos are from October 18, 2025.";
  }
  if (text.includes("summer") || text.includes("last year")) {
    return "Your summer memories include a blue morning at Lake Tahoe, slow afternoons at home, and a few weekends out among the trees. Lake Tahoe was July 7, 2025.";
  }
  if (text.includes("journal") || text.includes("written")) {
    return "Recently, you wrote about taking the long way back from the water, a Sunday dinner around the table, and the wildflowers behind the house.";
  }
  return "I found a few lovely threads in your saved memories. This preview can connect a question to your photos and journal entries once your personal memory assistant is ready.";
}

export default function ChatView() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [thinking, setThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const send = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;
    setMessages((current) => [...current, { role: "user", content: trimmed }]);
    setPrompt("");
    setThinking(true);
    window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: replyFor(trimmed) },
      ]);
      setThinking(false);
    }, 550);
  };

  return (
    <div className="flex min-h-[calc(100vh-152px)] flex-col">
      <PageHeading
        eyebrow="A familiar voice for your memories"
        title="Memory chat"
        description="Ask about a place, a person, or a moment you almost forgot."
      />
      <div className="mx-auto flex w-full max-w-[820px] flex-1 flex-col">
        <div className="flex-1 overflow-y-auto pb-5" aria-live="polite">
          {messages.length === 0 ? (
            <div className="grid min-h-[340px] content-center justify-items-center text-center">
              <span className="mb-5 grid size-[58px] place-items-center rounded-[20px] border border-[#e4e6dc] bg-[#eef1e8] text-[#5b7356]">
                <Sparkles size={24} strokeWidth={1.6} />
              </span>
              <h2 className="font-serif text-[28px] text-[#33372f]">
                A little help remembering?
              </h2>
              <p className="mt-2 max-w-[390px] text-[12px] leading-6 text-[#85877e]">
                Try a question about a place, a day, or something you wrote
                down.
              </p>
              <div className="mt-7 grid w-full gap-2 sm:grid-cols-3">
                {prompts.map((suggestion, index) => (
                  <button
                    key={suggestion}
                    onClick={() => send(suggestion)}
                    className="min-h-[65px] rounded-xl border border-[#e7e5dd] bg-[#fffefa] px-3 text-left text-[10px] leading-5 text-[#6b6f65] transition hover:border-[#c5d0bf] hover:bg-[#fcfcf8]"
                  >
                    {index === 0 ? (
                      <Sun size={13} className="mb-1.5 text-[#ad906b]" />
                    ) : index === 1 ? (
                      <ImageIcon size={13} className="mb-1.5 text-[#71836a]" />
                    ) : (
                      <MessageCircle
                        size={13}
                        className="mb-1.5 text-[#7b8b91]"
                      />
                    )}
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-5 py-5">
              {messages.map((message, index) => (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-[12px] leading-[1.75] ${message.role === "user" ? "rounded-br-md bg-[#e8ede4] text-[#374435]" : "rounded-bl-md border border-[#e8e6de] bg-[#fffefa] text-[#555950]"}`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="text-[11px] text-[#999b92]">
                  Looking through your memories...
                </div>
              )}
            </div>
          )}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send(prompt);
          }}
          className="sticky bottom-4 rounded-2xl border border-[#e5e3db] bg-[#fffefa] p-2 shadow-[0_6px_25px_rgba(38,41,35,0.07)]"
        >
          <label className="sr-only" htmlFor="chat-prompt">
            Ask about your memories
          </label>
          <div className="flex items-center gap-2">
            <input
              ref={inputRef}
              id="chat-prompt"
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="Ask about one of your memories..."
              className="h-11 min-w-0 flex-1 bg-transparent px-3 text-[12px] outline-none placeholder:text-[#a0a198]"
            />
            <Button
              type="submit"
              size="icon"
              disabled={!prompt.trim() || thinking}
              aria-label="Send message"
              className="size-10 shrink-0 rounded-xl"
            >
              <ArrowUp size={17} />
            </Button>
          </div>
          <p className="px-3 pb-1 text-[9px] text-[#a0a198]">
            Preview mode · responses are illustrative and stay in this browser
            session.
          </p>
        </form>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Send, TrainFront, X } from "lucide-react";
import {
  getInitialRileysChat,
  type RileysChatMessage,
} from "@/lib/rileys-chat-mock";

interface RileysChatContentProps {
  open: boolean;
  onClose: () => void;
  variant?: "dock" | "drawer";
}

export function RileysChatContent({
  open,
  onClose,
  variant = "dock",
}: RileysChatContentProps) {
  const [prevOpen, setPrevOpen] = useState(open);
  const [messages, setMessages] = useState<RileysChatMessage[]>(() => getInitialRileysChat());
  const [input, setInput] = useState("");

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setMessages(getInitialRileysChat());
      setInput("");
    }
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: "user", content: text },
    ]);
    setInput("");
  };

  if (!open && variant === "dock") return null;

  return (
    <div
      className={`flex h-full min-w-[20rem] w-80 shrink-0 flex-col border-riles-gold/40 bg-white shadow-xl ${
        variant === "dock" ? "border-l" : ""
      }`}
    >
      <header className="flex shrink-0 items-center justify-between border-b border-riles-gold/30 bg-riles-maroon px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-riles-gold bg-riles-maroon-dark">
            <TrainFront className="h-5 w-5 text-white" aria-hidden />
          </span>
          <h2 className="text-sm font-bold leading-tight text-white">
            Rileys — Your Academic Dispatcher 🚂
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded-lg p-1.5 text-white/85 transition hover:bg-white/10"
          aria-label="Close Rileys panel"
        >
          <X className="h-5 w-5" />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 flex-col bg-gradient-to-b from-gray-50 to-white">
        <ul className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
          {messages.map((msg) => (
            <li
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[95%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                  msg.role === "ai"
                    ? "rounded-bl-md border border-riles-gold/30 bg-white text-gray-800"
                    : "rounded-br-md bg-riles-maroon text-white"
                }`}
              >
                {msg.role === "ai" && (
                  <p className="mb-1 text-[10px] font-extrabold uppercase tracking-wide text-riles-maroon">
                    Rileys
                  </p>
                )}
                <p>{msg.content}</p>
              </div>
            </li>
          ))}
        </ul>

        <form
          onSubmit={handleSend}
          className="shrink-0 border-t border-gray-200 bg-white px-3 py-3"
        >
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Rileys to adjust your study tracks..."
              className="min-w-0 flex-1 rounded-xl border border-gray-300 px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-riles-maroon focus:outline-none focus:ring-2 focus:ring-riles-gold/40"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-riles-maroon text-white shadow-md transition hover:bg-riles-maroon-dark disabled:opacity-40"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

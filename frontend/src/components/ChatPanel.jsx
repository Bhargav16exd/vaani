import { useEffect, useRef, useState } from "react";
import { Send, Sparkles } from "lucide-react";
import MessageBubble from "./MessageBubble";

export default function ChatPanel({ messages, isGenerating, onSend }) {
  const [inputValue, setInputValue] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!inputValue.trim() || isGenerating) return;
    onSend(inputValue);
    setInputValue("");
  }

  return (
    <div className="flex h-full flex-col">
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-3 text-center">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-950 bg-lavender-300">
              <Sparkles size={18} className="text-ink-950" />
            </div>
            <p className="max-w-xs text-sm text-ink-500">
              Ask a question by typing below, or use the microphone on the right.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="border-t border-ink-950/15 p-4">
        <div className="flex items-center gap-2 rounded-xl border border-ink-950/25 bg-cream-50 px-3 py-2 focus-within:border-ink-950">
          <input
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            placeholder="Type a question..."
            className="flex-1 bg-transparent text-sm text-ink-950 outline-none placeholder:text-ink-500/60"
            disabled={isGenerating}
          />
          <button
            type="submit"
            disabled={isGenerating || !inputValue.trim()}
            className="btn-sticker flex h-8 w-8 items-center justify-center bg-lavender-400 text-ink-950 shadow-sticker-sm disabled:opacity-30"
          >
            <Send size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}

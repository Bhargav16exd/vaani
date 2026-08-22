import ContextChunks from "./ContextChunks";

function StatusLabel({ status }) {
  if (status === "generating") {
    return <span className="text-xs text-ink-500">Generating…</span>;
  }
  if (status === "error") {
    return <span className="text-xs text-wine-500">Error</span>;
  }
  if (status === "blocked") {
    return <span className="text-xs text-peach-500">Blocked by guardrail</span>;
  }
  return null;
}

export default function MessageBubble({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] ${isUser ? "" : "w-full"}`}>
        <div className="mb-1 flex items-center gap-2">
          <span
            className={`tag-chip ${isUser ? "bg-lavender-400 !text-ink-950" : "bg-peach-400 !text-ink-950"}`}
          >
            {isUser ? "You" : "Assistant"}
          </span>
          <StatusLabel status={message.status} />
        </div>
        <div
          className={
            isUser
              ? "rounded-2xl border border-ink-950 bg-lavender-200 px-4 py-2.5 text-sm text-ink-950"
              : "card px-4 py-2.5 text-sm text-ink-950"
          }
        >
          {!message.text && (message.status === "generating" || message.status === "streaming") ? (
            <span className="inline-flex gap-1">
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-950/40 [animation-delay:-0.2s]" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-950/40" />
              <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-950/40 [animation-delay:0.2s]" />
            </span>
          ) : (
            <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
          )}
        </div>
        {!isUser && <ContextChunks chunks={message.context} />}
        {!isUser && message.warning && (
          <p className="mt-1 text-xs text-peach-500">{message.warning}</p>
        )}
        {!isUser && message.timings?.total_ms && (
          <p className="mt-1 text-[10px] text-ink-500">
            retrieval {message.timings.retrieval_ms}ms · generation{" "}
            {message.timings.generation_ms}ms · total {message.timings.total_ms}ms
          </p>
        )}
      </div>
    </div>
  );
}

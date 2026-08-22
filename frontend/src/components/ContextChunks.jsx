export default function ContextChunks({ chunks }) {
  if (!chunks || chunks.length === 0) return null;

  return (
    <details className="mt-2 rounded-lg border border-ink-950/20 bg-cream-200 px-3 py-2 text-xs text-ink-700">
      <summary className="cursor-pointer select-none font-medium text-ink-950">
        Retrieved context ({chunks.length})
      </summary>
      <ul className="mt-2 space-y-2">
        {chunks.map((chunk, index) => (
          <li key={index} className="border-l-2 border-peach-500 pl-2">
            <p className="line-clamp-2">{chunk.text}</p>
            <span className="text-[10px] text-ink-500">
              similarity {chunk.similarity.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mic,
  AudioLines,
  Layers,
  Database,
  ShieldCheck,
  MessageSquare,
  Server,
  Cpu,
  Boxes,
  Palette,
} from "lucide-react";
import PageHeader from "../components/PageHeader";

const PIPELINE = [
  {
    icon: Mic,
    title: "Voice input",
    detail: "Browser MediaRecorder captures audio as a webm blob, streamed to the backend.",
  },
  {
    icon: AudioLines,
    title: "Speech-to-text",
    detail: "Sarvam STT (saaras:v3) transcribes the recording, with native support for Indian languages.",
  },
  {
    icon: Layers,
    title: "Chunking & indexing",
    detail: "MSMARCO-XI passages are split with a multi-strategy chunker before embedding.",
  },
  {
    icon: Database,
    title: "Vector retrieval",
    detail: "ChromaDB does a cosine-similarity nearest-neighbor search over multilingual embeddings.",
  },
  {
    icon: ShieldCheck,
    title: "Guardrails",
    detail: "Input, context-grounding and answer-grounding checks run before and after generation.",
  },
  {
    icon: MessageSquare,
    title: "Answer generation",
    detail: "Sarvam Chat (sarvam-105b) streams a grounded answer, token by token, over SSE.",
  },
];

const SECTIONS = [
  {
    key: "chunking",
    label: "Chunking strategy",
    items: [
      {
        name: "Whole-passage",
        desc: "Passages under the target length are kept intact — no information lost to unnecessary splitting.",
      },
      {
        name: "Paragraph-aware splitting",
        desc: "Longer passages split on natural paragraph boundaries first, preserving semantic units.",
      },
      {
        name: "Sentence-grouped fallback",
        desc: "Paragraphs still too long fall back to sentence-boundary grouping, targeted at ~400 characters per chunk.",
      },
      {
        name: "Sliding overlap",
        desc: "Each chunk carries the last ~15 words of the previous one, so retrieval doesn't lose context at a hard boundary.",
      },
      {
        name: "Metadata-aware tagging",
        desc: "Every chunk is tagged with doc_id, chunk_index, strategy and source — enabling strategy-aware retrieval and debugging.",
      },
    ],
  },
  {
    key: "guardrails",
    label: "Guardrails",
    items: [
      {
        name: "Input guardrail",
        desc: "Rejects empty/too-short queries and filters unsafe or inappropriate keywords before any retrieval happens.",
      },
      {
        name: "Context grounding",
        desc: "If the best retrieved chunk's similarity falls below threshold, the system declines rather than guessing.",
      },
      {
        name: "Answer grounding",
        desc: "Generated answers are checked for lexical overlap with retrieved context to catch ungrounded hallucination.",
      },
      {
        name: "Graceful fallback",
        desc: 'When grounding fails, the system returns an explicit "I couldn\'t find enough relevant information" message instead of answering blind.',
      },
    ],
  },
  {
    key: "stack",
    label: "Tech stack",
    items: [
      { name: "Sarvam AI", desc: "Speech-to-text (saaras:v3) & LLM generation (sarvam-105b)", icon: AudioLines },
      { name: "ChromaDB", desc: "Persistent vector store, cosine similarity search", icon: Database },
      { name: "Sentence-Transformers", desc: "paraphrase-multilingual-MiniLM-L12-v2 embeddings", icon: Cpu },
      { name: "FastAPI", desc: "Streaming API layer with SSE for token-by-token answers", icon: Server },
      { name: "React + Vite", desc: "Frontend app shell and build tooling", icon: Boxes },
      { name: "Tailwind + Framer Motion", desc: "Design system and motion layer", icon: Palette },
    ],
  },
];

export default function Architecture() {
  const [activeSection, setActiveSection] = useState(SECTIONS[0].key);
  const current = SECTIONS.find((s) => s.key === activeSection);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 pt-16">
      <PageHeader
        eyebrow="System design"
        title="How the pipeline works."
        italicTitle="Every step, in order."
        description="Every voice query flows through a harnessed, guardrailed retrieval-augmented generation pipeline — not a single raw prompt-in, text-out call."
      />

      <div className="relative mx-auto mt-20 max-w-2xl">
        <div className="absolute left-6 top-6 bottom-6 w-px border-l-2 border-dashed border-ink-950/25" />
        <div className="space-y-8">
          {PIPELINE.map((stage, index) => (
            <motion.div
              key={stage.title}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              className="relative flex items-start gap-5"
            >
              <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-ink-950 bg-lavender-300">
                <stage.icon size={18} className="text-ink-950" />
              </div>
              <div className="card flex-1 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                  Step {index + 1}
                </p>
                <h3 className="font-display text-lg font-medium text-ink-950">{stage.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-700">{stage.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <section className="mt-28 grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
        <div className="flex gap-2 overflow-x-auto pr-6 md:flex-col md:gap-1 md:overflow-visible md:pr-0">
          {SECTIONS.map((section) => (
            <button
              key={section.key}
              onClick={() => setActiveSection(section.key)}
              className={`shrink-0 whitespace-nowrap border-l-4 px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                activeSection === section.key
                  ? "border-peach-500 text-ink-950"
                  : "border-transparent text-ink-500 hover:text-ink-950"
              }`}
            >
              {section.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {current.items.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="card flex items-start gap-3 p-5"
            >
              {item.icon && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-ink-950 bg-peach-300">
                  <item.icon size={16} className="text-ink-950" />
                </div>
              )}
              <div>
                <h4 className="font-display text-sm font-semibold text-ink-950">{item.name}</h4>
                <p className="mt-1.5 text-sm text-ink-700">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

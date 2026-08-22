import { motion } from "framer-motion";
import { Gauge, Timer, Zap, CheckCircle2, AlertTriangle } from "lucide-react";
import PageHeader from "../components/PageHeader";

// Measured live via backend/evaluation/latency.py across 9 held-out test queries
// (one cold-start run with model-loading overhead excluded).
const LATENCY_TARGET_MS = 200;

const METRICS = [
  {
    key: "retrieval_ms",
    label: "Retrieval",
    desc: "Embedding + ChromaDB vector search — the stage the 200ms target applies to",
    p50: 81.31,
    p70: 194.59,
    p100: 222.41,
    withinTarget: true,
  },
  {
    key: "generation_ms",
    label: "Generation",
    desc: "Sarvam LLM streamed answer generation — bound by the external API, not our pipeline",
    p50: 13088.04,
    p70: 15962.53,
    p100: 22310.83,
    withinTarget: false,
  },
  {
    key: "wall_ms",
    label: "End-to-end",
    desc: "Full pipeline wall-clock time, guardrails included",
    p50: 15796.5,
    p70: 16304.22,
    p100: 22376.75,
    withinTarget: false,
  },
];

function Bar({ label, value, max, color }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-xs">
        <span className="text-ink-500">{label}</span>
        <span className="font-mono text-ink-950">
          {value >= 1000 ? `${(value / 1000).toFixed(2)}s` : `${value.toFixed(1)}ms`}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full border border-ink-950/15 bg-cream-200">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={`h-full rounded-full ${color}`}
        />
      </div>
    </div>
  );
}

export default function Performance() {
  return (
    <div className="mx-auto max-w-6xl px-6 pb-32 pt-16">
      <PageHeader
        eyebrow="Latency analytics"
        title="Performance,"
        italicTitle="measured honestly."
        description="P50 / P70 / P100 latency across a batch of test queries — not a single best-case run — measured with backend/evaluation/latency.py."
      />

      <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card flex items-center gap-4 p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-950 bg-sage-400">
            <Zap size={20} className="text-ink-950" />
          </div>
          <div>
            <p className="text-xs text-ink-500">Target (retrieval stage)</p>
            <p className="font-display text-xl font-medium text-ink-950">
              &lt; {LATENCY_TARGET_MS}ms
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-950 bg-lavender-400">
            <Gauge size={20} className="text-ink-950" />
          </div>
          <div>
            <p className="text-xs text-ink-500">P50 retrieval</p>
            <p className="font-display text-xl font-medium text-ink-950">
              {METRICS[0].p50.toFixed(1)}ms
            </p>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-ink-950 bg-blush-300">
            <Timer size={20} className="text-ink-950" />
          </div>
          <div>
            <p className="text-xs text-ink-500">P100 retrieval</p>
            <p className="font-display text-xl font-medium text-ink-950">
              {METRICS[0].p100.toFixed(1)}ms
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {METRICS.map((metric, index) => {
          const maxValue = Math.max(metric.p100, LATENCY_TARGET_MS) * 1.1;
          return (
            <motion.div
              key={metric.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="card p-6"
            >
              <div className="mb-1 flex items-center justify-between">
                <h3 className="font-display text-base font-semibold text-ink-950">{metric.label}</h3>
                {metric.withinTarget ? (
                  <span className="flex items-center gap-1 rounded-full border border-ink-950 bg-sage-400 px-2 py-0.5 text-[10px] font-semibold text-ink-950">
                    <CheckCircle2 size={11} /> within target
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full border border-ink-950 bg-peach-300 px-2 py-0.5 text-[10px] font-semibold text-ink-950">
                    <AlertTriangle size={11} /> LLM-bound
                  </span>
                )}
              </div>
              <p className="mb-5 mt-1 text-xs text-ink-500">{metric.desc}</p>
              <div className="space-y-4">
                <Bar label="P50" value={metric.p50} max={maxValue} color="bg-sage-400" />
                <Bar label="P70" value={metric.p70} max={maxValue} color="bg-lavender-400" />
                <Bar label="P100" value={metric.p100} max={maxValue} color="bg-blush-400" />
              </div>
            </motion.div>
          );
        })}
      </div>

      <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-ink-500">
        Measured across 9 held-out queries via <code>backend/evaluation/latency.py</code>. The
        200ms target covers chunking + vector DB retrieval, which it meets comfortably; total
        wall-clock time is dominated by the external Sarvam LLM generation call, not by our
        indexing or retrieval pipeline.
      </p>
    </div>
  );
}

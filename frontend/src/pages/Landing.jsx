import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Mic, Square, ArrowUpRight } from "lucide-react";
import LanguageSelect from "../components/LanguageSelect";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { transcribeAudio } from "../api/client";
import { useLanguage } from "../context/LanguageContext";
import { getExampleQueries } from "../data/exampleQueries";

export default function Landing() {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const exampleQueries = getExampleQueries(language);
  const { isRecording, error, startRecording, stopRecording } = useVoiceRecorder();
  const [status, setStatus] = useState("idle");

  async function handleMicClick() {
    if (isRecording) {
      setStatus("transcribing");
      const audioBlob = await stopRecording();
      if (!audioBlob) {
        setStatus("idle");
        return;
      }
      try {
        const text = await transcribeAudio(audioBlob, language);
        navigate("/console", { state: { initialQuery: text } });
      } catch (err) {
        setStatus("idle");
      }
    } else {
      setStatus("recording");
      await startRecording();
    }
  }

  function handleExampleClick(query) {
    navigate("/console", { state: { initialQuery: query } });
  }

  const isBusy = status === "transcribing";

  return (
    <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-32 pt-16 text-center">
      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500"
      >
        Voice-enabled RAG · HH Goa 2026
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-ink-950 sm:text-6xl md:text-7xl"
      >
        Ask out loud.
        <br />
        <span className="italic">Get grounded answers.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-6 max-w-2xl text-balance text-lg text-ink-700"
      >
        Speak a question and this pipeline transcribes it, retrieves the most relevant
        passages from the MSMARCO-XI dataset through a multi-strategy chunked vector
        index, and streams back an answer grounded in real context — end to end, in
        real time.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-8"
      >
        <LanguageSelect />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative mt-10 flex flex-col items-center gap-4"
      >
        <div className="relative flex h-36 w-36 items-center justify-center">
          {isRecording && (
            <>
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lavender-400/60" />
              <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lavender-400/60 [animation-delay:0.6s]" />
            </>
          )}
          <button
            onClick={handleMicClick}
            disabled={isBusy}
            className={`btn-sticker relative flex h-28 w-28 items-center justify-center !rounded-full disabled:opacity-60 ${
              isRecording ? "bg-rose-300" : "bg-lavender-400"
            }`}
          >
            {isRecording ? (
              <Square size={28} className="text-ink-950" fill="#141311" />
            ) : (
              <Mic size={30} className="text-ink-950" />
            )}
          </button>
        </div>
        <p className="text-sm text-ink-500">
          {isBusy
            ? "Transcribing…"
            : isRecording
            ? "Listening — tap to stop"
            : "Tap to ask with your voice"}
        </p>
        {error && <p className="text-sm text-wine-500">{error}</p>}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25 }}
        className="mt-20 w-full"
      >
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">
          Or try one of these
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {exampleQueries.map((query) => (
            <button
              key={query}
              onClick={() => handleExampleClick(query)}
              className="card group flex items-center justify-between px-5 py-4 text-left text-sm text-ink-950 transition-transform hover:-translate-y-0.5 hover:shadow-sticker-sm"
            >
              <span className="font-medium">{query}</span>
              <ArrowUpRight
                size={16}
                className="shrink-0 text-ink-500 transition-colors group-hover:text-ink-950"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

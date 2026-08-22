import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import ChatPanel from "../components/ChatPanel";
import VoicePanel from "../components/VoicePanel";
import LanguageSelect from "../components/LanguageSelect";
import { useChat } from "../hooks/useChat";
import { useVoiceRecorder } from "../hooks/useVoiceRecorder";
import { transcribeAudio } from "../api/client";
import { useLanguage } from "../context/LanguageContext";

export default function Console() {
  const location = useLocation();
  const { language } = useLanguage();
  const { messages, isGenerating, sendQuery } = useChat();
  const { isRecording, error: micError, startRecording, stopRecording } = useVoiceRecorder();
  const [voiceState, setVoiceState] = useState("idle");
  const [transcript, setTranscript] = useState("");
  const [transcribeError, setTranscribeError] = useState(null);
  const consumedInitialQuery = useRef(false);

  useEffect(() => {
    const initialQuery = location.state?.initialQuery;
    if (initialQuery && !consumedInitialQuery.current) {
      consumedInitialQuery.current = true;
      sendQuery(initialQuery, language);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.state]);

  async function handleToggleRecord() {
    if (isRecording) {
      setVoiceState("transcribing");
      const audioBlob = await stopRecording();
      if (!audioBlob) {
        setVoiceState("idle");
        return;
      }

      setTranscribeError(null);
      try {
        const text = await transcribeAudio(audioBlob, language);
        setTranscript(text);
        setVoiceState("idle");
        await sendQuery(text, language);
      } catch (err) {
        setTranscribeError("Speech transcription failed.");
        setVoiceState("idle");
      }
    } else {
      setTranscript("");
      setTranscribeError(null);
      await startRecording();
      setVoiceState("recording");
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="mx-auto flex max-w-7xl flex-col px-4 pb-4 pt-10 sm:px-6 md:h-[calc(100vh-96px)]"
    >
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-medium text-ink-950">Console</h1>
          <p className="text-sm text-ink-500">Ask by voice or type — grounded in retrieved context.</p>
        </div>
        <LanguageSelect className="self-start sm:self-auto" />
      </div>

      <div className="card grid flex-1 grid-cols-1 overflow-hidden md:grid-cols-[1fr_360px]">
        <div className="min-h-[420px] overflow-hidden border-b border-ink-950/15 md:min-h-0 md:border-b-0 md:border-r">
          <ChatPanel
            messages={messages}
            isGenerating={isGenerating}
            onSend={(text) => sendQuery(text, language)}
          />
        </div>
        <div className="min-h-[320px] overflow-hidden bg-cream-200 md:min-h-0">
          <VoicePanel
            voiceState={voiceState}
            transcript={transcript}
            error={micError || transcribeError}
            onToggleRecord={handleToggleRecord}
          />
        </div>
      </div>
    </motion.div>
  );
}

import { Mic, Square } from "lucide-react";

function StatusText({ voiceState }) {
  const labels = {
    idle: "Click to speak",
    recording: "Recording… click to stop",
    transcribing: "Transcribing…",
  };
  return <p className="text-sm text-ink-500">{labels[voiceState] || "Click to speak"}</p>;
}

export default function VoicePanel({ voiceState, transcript, error, onToggleRecord }) {
  const isRecording = voiceState === "recording";
  const isBusy = voiceState === "transcribing";

  return (
    <div className="flex h-full flex-col items-center justify-center gap-6 px-6">
      <div className="relative flex h-32 w-32 items-center justify-center">
        {isRecording && (
          <>
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lavender-400/60" />
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-lavender-400/60 [animation-delay:0.6s]" />
          </>
        )}
        <button
          onClick={onToggleRecord}
          disabled={isBusy}
          className={`btn-sticker relative flex h-28 w-28 items-center justify-center !rounded-full disabled:opacity-50 ${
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

      <StatusText voiceState={voiceState} />

      {error && <p className="text-sm text-wine-500">{error}</p>}

      {transcript && (
        <div className="card max-w-xs px-4 py-3 text-center text-sm text-ink-700">
          "{transcript}"
        </div>
      )}
    </div>
  );
}

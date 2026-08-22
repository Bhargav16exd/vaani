const API_BASE_URL = import.meta.env.VITE_API_URL ?? "https://api.hivaani.in";

export async function transcribeAudio(audioBlob) {
  const formData = new FormData();
  formData.append("file", audioBlob, "recording.webm");

  const response = await fetch(`${API_BASE_URL}/api/transcribe`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Speech transcription failed.");
  }

  const data = await response.json();
  return data.transcript;
}

export async function streamQuery(query, onEvent, language) {
  const response = await fetch(`${API_BASE_URL}/api/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, language }),
  });

  if (!response.ok || !response.body) {
    throw new Error("Something went wrong while generating the answer.");
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    buffer += decoder.decode(value, { stream: true });
    const parts = buffer.split("\n\n");
    buffer = parts.pop();

    for (const part of parts) {
      if (!part.startsWith("data:")) continue;
      const jsonText = part.slice("data:".length).trim();
      if (!jsonText) continue;
      onEvent(JSON.parse(jsonText));
    }
  }
}

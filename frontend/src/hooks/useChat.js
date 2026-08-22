import { useState } from "react";
import { streamQuery } from "../api/client";

let nextId = 1;

function createMessage(role, text, extra = {}) {
  return { id: nextId++, role, text, ...extra };
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  function updateMessage(id, updates) {
    setMessages((prev) =>
      prev.map((message) => (message.id === id ? { ...message, ...updates } : message))
    );
  }

  async function sendQuery(queryText, language) {
    const trimmed = queryText.trim();
    if (!trimmed) return;

    setMessages((prev) => [...prev, createMessage("user", trimmed)]);

    const assistantMessage = createMessage("assistant", "", {
      status: "generating",
      context: [],
    });
    setMessages((prev) => [...prev, assistantMessage]);
    setIsGenerating(true);

    try {
      await streamQuery(trimmed, (event) => {
        if (event.type === "context") {
          updateMessage(assistantMessage.id, { context: event.chunks, status: "streaming" });
        } else if (event.type === "token") {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === assistantMessage.id
                ? { ...message, text: message.text + event.text, status: "streaming" }
                : message
            )
          );
        } else if (event.type === "blocked") {
          updateMessage(assistantMessage.id, { text: event.reason, status: "blocked" });
        } else if (event.type === "error") {
          updateMessage(assistantMessage.id, { text: event.reason, status: "error" });
        } else if (event.type === "warning") {
          updateMessage(assistantMessage.id, { warning: event.reason });
        } else if (event.type === "done") {
          updateMessage(assistantMessage.id, { status: "done", timings: event.timings });
        }
      }, language);
    } catch (err) {
      updateMessage(assistantMessage.id, {
        text: "Something went wrong while generating the answer.",
        status: "error",
      });
    } finally {
      setIsGenerating(false);
    }
  }

  return { messages, isGenerating, sendQuery };
}

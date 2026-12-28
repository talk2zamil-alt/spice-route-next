"use client";

import { useState } from "react";
import type { BookingDraft } from "./BookingForm";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  // Only there when the assistant has prepared a booking
  booking?: BookingDraft | null;
};

export default function ChatBox({
  onFillForm,
}: {
  onFillForm: (booking: BookingDraft) => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = question.trim();
    if (text === "" || thinking) return;

    // Show the question straight away, then wait for the answer
    const newMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: text },
    ];
    setMessages(newMessages);
    setQuestion("");
    setError("");
    setThinking(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The newest 9 messages are enough for the assistant to follow the chat
        body: JSON.stringify({ messages: newMessages.slice(-9) }),
      });
      const result = await response.json();
      if (!result.ok) throw new Error(result.message);

      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content: result.answer,
          booking: result.booking,
        },
      ]);
    } catch {
      // Put the question back in the box, so the guest can try again
      setMessages(messages);
      setQuestion(text);
      setError("Sorry, I could not answer just now. Please try again soon.");
    } finally {
      setThinking(false);
    }
  }

  return (
    <section id="ask" className="section" aria-labelledby="ask-heading">
      <h2 id="ask-heading" className="section-title">
        Ask Our Assistant
      </h2>
      <p className="section-note">
        Ask about the menu, prices or opening hours, or get help with a booking.
        This is an AI, so it can make mistakes. Please do not type personal
        details.
      </p>

      <div className="mt-4 rounded-xl border border-line bg-surface p-4">
        <div role="log" aria-label="Chat" className="flex flex-col gap-3">
          <div className="max-w-[85%] self-start rounded-xl border border-line px-4 py-2">
            Welcome to Spice Route Kitchen! How can I help you?
          </div>
          {messages.map((message, index) => {
            const booking = message.booking;
            return (
              <div
                key={index}
                className={`max-w-[85%] whitespace-pre-line break-words rounded-xl px-4 py-2 ${
                  message.role === "user"
                    ? "self-end bg-accent text-[#17110d]"
                    : "self-start border border-line"
                }`}
              >
                <span className="sr-only">
                  {message.role === "user" ? "You: " : "Assistant: "}
                </span>
                {message.content}
                {booking && (
                  <button
                    type="button"
                    onClick={() => onFillForm(booking)}
                    className="mt-3 mb-1 block cursor-pointer rounded-full bg-accent px-4 py-2 font-semibold text-[#17110d] hover:opacity-90"
                  >
                    Fill the booking form
                  </button>
                )}
              </div>
            );
          })}
          {thinking && <div className="text-muted">Thinking...</div>}
        </div>

        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <label htmlFor="chat-question" className="sr-only">
            Your question
          </label>
          <input
            id="chat-question"
            type="text"
            required
            maxLength={500}
            autoComplete="off"
            placeholder="What can I eat for brunch?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="min-w-0 flex-1 rounded-full border border-line bg-transparent px-4 py-2"
          />
          <button
            type="submit"
            disabled={thinking}
            className="cursor-pointer rounded-full bg-accent px-5 py-2 font-semibold text-[#17110d] hover:opacity-90 disabled:opacity-60"
          >
            Ask
          </button>
        </form>
        <p role="status" className="mt-2 text-muted">
          {error}
        </p>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import axios from "axios";
import { Bot, SendHorizonal, User } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "👋 Hello! I'm your AI Stock Assistant. Ask me anything about a stock.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const question = input;

    // Add user message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setInput("");
    setLoading(true);

    try {
      console.log("Sending request to FastAPI...");

      const res = await axios.post(
        "http://127.0.0.1:8000/api/assistant/chat",
        {
          question,
          symbol: "RELIANCE.NS",
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Response:", res.data);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: res.data.answer,
        },
      ]);
    } catch (err: any) {
      console.error("========== AI ERROR ==========");

      if (err.response) {
        console.error("Status:", err.response.status);
        console.error("Status Text:", err.response.statusText);
        console.error("Response:", err.response.data);
      } else if (err.request) {
        console.error("No response received from backend.");
        console.error(err.request);
      } else {
        console.error("Message:", err.message);
      }

      console.error("Full Error:", err);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Unable to connect to backend.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl h-[650px] flex flex-col shadow-lg">
      {/* Header */}
      <div className="p-5 border-b border-slate-800 flex items-center gap-3">
        <Bot className="text-blue-500" size={28} />

        <div>
          <h2 className="text-white font-bold text-xl">
            AI Stock Assistant
          </h2>

          <p className="text-slate-400 text-sm">
            Powered by FastAPI
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] rounded-xl px-4 py-3 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-slate-200"
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {msg.role === "assistant" ? (
                  <Bot size={16} />
                ) : (
                  <User size={16} />
                )}

                <span className="text-xs font-semibold">
                  {msg.role === "assistant" ? "AI" : "You"}
                </span>
              </div>

              <p>{msg.content}</p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-slate-400">
            🤖 AI is thinking...
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-slate-800 p-4 flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          placeholder="Ask about any stock..."
          className="flex-1 bg-slate-800 rounded-xl px-4 py-3 text-white outline-none"
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 transition px-5 rounded-xl text-white"
        >
          <SendHorizonal size={20} />
        </button>
      </div>
    </div>
  );
}
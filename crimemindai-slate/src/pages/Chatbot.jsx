import Layout from "../components/Layout";
import PageHeader from "../components/PageHeader";
import ChatMessage from "../components/ChatMessage";
import { sendChatMessage } from "../services/chatbot";
import { useMemo, useState } from "react";
import { Paperclip, Mic, Send, Sparkles } from "lucide-react";

const suggestedPrompts = [
  "Show repeat offenders in Bangalore East",
  "Summarize FIR 104430006202600001",
  "Show crime hotspots in Mysore",
  "Analyze robbery trends in last 6 months",
];


function Chatbot() {
  const [messages, setMessages] = useState([
    {
      id: "seed-ai",
      role: "assistant",
      content: "Ask me about FIRs, crime clusters, repeat offenders, or district-level hotspots.",
      time: "Now",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  function handlePromptClick(prompt) {
    setInput(prompt);
  }

  async function handleSend(event) {
    event.preventDefault();

    const trimmedInput = input.trim();
    if (!trimmedInput || loading) return;

    const userMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmedInput,
        time: "Just now",
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setInput("");
    setLoading(true);

    try {
        const response = await sendChatMessage(trimmedInput);

        const aiMessage = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response.response || "No response received.",
        time: "Just now",
        };

        setMessages((currentMessages) => [...currentMessages, aiMessage]);
    } catch (error) {
        console.error("Chatbot error:", error);

        setMessages((currentMessages) => [
        ...currentMessages,
        {
            id: `assistant-error-${Date.now()}`,
            role: "assistant",
            content: "Backend connection failed.",
            time: "Just now",
        },
        ]);
    } finally {
        setLoading(false);
    }
  }

  return (
    <Layout>
      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-6xl flex-col gap-6">
        <PageHeader
          eyebrow="AI Assistant"
          title="AI Crime Assistant"
          subtitle="Query crime intelligence using natural language"
        />

        <section className="flex flex-1 flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] shadow-[0_30px_120px_rgba(0,0,0,0.35)] backdrop-blur">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4 sm:px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-cyan-300/70">Live investigation workspace</p>
              <h2 className="mt-1 text-lg font-semibold text-white">CrimeMind AI Assistant</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.7)]" />
              Demo mode
            </div>
          </div>

          <div className="flex-1 space-y-5 overflow-y-auto px-5 py-6 sm:px-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} role={message.role} content={message.content} time={message.time} />
            ))}

            {loading ? (
              <div className="flex justify-start">
                <div className="flex items-center gap-3 rounded-[1.5rem] border border-white/10 bg-slate-900/80 px-4 py-3 text-slate-300">
                  <Sparkles className="h-4 w-4 animate-pulse text-cyan-300" />
                  Analyzing signals...
                </div>
              </div>
            ) : null}
          </div>

          <div className="border-t border-white/10 px-5 pb-5 pt-4 sm:px-6">
            <div className="mb-4 flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handlePromptClick(prompt)}
                  className="rounded-full border border-cyan-400/15 bg-cyan-400/8 px-4 py-2 text-left text-sm text-cyan-100 transition hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-cyan-400/12"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form onSubmit={handleSend} className="rounded-[1.75rem] border border-white/10 bg-slate-900/85 p-3 shadow-[0_24px_60px_rgba(0,0,0,0.22)]">
              <div className="flex items-end gap-3">
                <button
                  type="button"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Attach file"
                >
                  <Paperclip className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Use microphone"
                >
                  <Mic className="h-4 w-4" />
                </button>

                <div className="flex-1">
                  <label className="sr-only" htmlFor="crime-assistant-input">
                    Ask the crime assistant
                  </label>
                  <textarea
                    id="crime-assistant-input"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    placeholder="Ask about FIRs, hotspots, offenders, trends, or case summaries..."
                    rows={2}
                    className="min-h-[56px] w-full resize-none rounded-[1.25rem] border border-white/10 bg-slate-950 px-4 py-3 text-sm leading-6 text-slate-100 placeholder:text-slate-500 outline-none transition focus:border-cyan-400/40 focus:ring-2 focus:ring-cyan-400/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!canSend}
                  className="inline-flex h-11 shrink-0 items-center gap-2 rounded-2xl bg-cyan-400 px-4 text-sm font-medium text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  Send
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>
    </Layout>
  );
}

export default Chatbot;

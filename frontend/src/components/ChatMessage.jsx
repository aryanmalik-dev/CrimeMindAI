import { Bot, User } from "lucide-react";

function ChatMessage({ role, content, time }) {
  const isUser = role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`flex max-w-[88%] items-start gap-3 sm:max-w-[78%] ${
          isUser ? "flex-row-reverse" : "flex-row"
        }`}
      >
        <div
          className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border shadow-[0_0_24px_rgba(0,0,0,0.22)] ${
            isUser
              ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-200"
              : "border-white/10 bg-white/5 text-slate-200"
          }`}
        >
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </div>

        <div
          className={`rounded-[1.5rem] border px-4 py-3 shadow-[0_24px_60px_rgba(0,0,0,0.18)] ${
            isUser
              ? "border-cyan-400/20 bg-cyan-400/12 text-slate-50"
              : "border-white/10 bg-slate-900/80 text-slate-100"
          }`}
        >
          <p className="whitespace-pre-wrap text-sm leading-7 text-slate-100">{content}</p>
          {time ? <p className="mt-2 text-[11px] uppercase tracking-[0.28em] text-slate-500">{time}</p> : null}
        </div>
      </div>
    </div>
  );
}

export default ChatMessage;
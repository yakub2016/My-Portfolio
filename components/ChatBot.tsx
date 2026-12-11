"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { answer, suggestions } from "@/lib/chatbot";
import { profile } from "@/lib/data";

type Message = { id: number; from: "bot" | "user"; text: string };

const GREETING = `Hi, I'm ${profile.firstName}'s assistant. Ask me about his skills, AWS work, payment integrations or how to reach him.`;
const MAX_LENGTH = 300;

/** Floating assistant at the bottom-right. Answers come from the portfolio's own data. */
export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "bot", text: GREETING }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const nextId = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  // Clear any pending reply if the widget unmounts.
  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (raw: string) => {
    const text = raw.trim().slice(0, MAX_LENGTH);
    if (!text || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text }]);
    setInput("");
    setTyping(true);
    // A short, varying pause so replies feel like someone typing.
    const reply = answer(text);
    const delay = Math.min(1600, 600 + reply.length * 6);
    timer.current = setTimeout(() => {
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", text: reply }]);
      setTyping(false);
    }, delay);
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    ask(input);
  };

  const showSuggestions = messages.length === 1 && !typing;

  return (
    <>
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Chat with Yakub's assistant"}
        aria-expanded={open}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.6, duration: 0.5 }}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="shine fixed bottom-5 right-5 z-[70] grid h-14 w-14 place-items-center rounded-full bg-primary-500 text-white shadow-[0_10px_30px_-8px_rgba(59,130,246,0.7)] sm:bottom-6 sm:right-6"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "chat"}
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid place-items-center text-xl"
          >
            {open ? <FiX /> : <FiMessageCircle />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            key="panel"
            role="dialog"
            aria-label="Chat with Yakub's assistant"
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(8px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-24 right-3 z-[70] flex h-[min(540px,70vh)] w-[min(380px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:bottom-24 sm:right-6"
          >
            {/* header */}
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary-500 font-mono text-sm text-white">
                {profile.firstName.charAt(0)}
              </span>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white">{profile.firstName}&apos;s assistant</div>
                <div className="flex items-center gap-1.5 text-xs text-neutral-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-400" /> Answers from this site
                </div>
              </div>
            </div>

            {/* messages */}
            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={m.from === "user" ? "flex justify-end" : "flex justify-start"}
                >
                  <div
                    className={
                      m.from === "user"
                        ? "max-w-[82%] whitespace-pre-line rounded-2xl rounded-br-md bg-primary-500 px-4 py-2.5 text-sm text-white"
                        : "max-w-[86%] whitespace-pre-line rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-4 py-2.5 text-sm leading-relaxed text-neutral-200"
                    }
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/5 px-4 py-3">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-neutral-400"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {showSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => ask(s)}
                      className="rounded-full border border-primary-400/30 bg-primary-500/10 px-3 py-1.5 text-left text-xs text-primary-200 transition hover:bg-primary-500/20"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* input */}
            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={MAX_LENGTH}
                placeholder="Ask about skills, AWS, payments…"
                aria-label="Your question"
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 focus:border-primary-500/70 focus:outline-none focus:ring-2 focus:ring-primary-500/25"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send question"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary-500 text-white transition hover:bg-primary-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <FiSend />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}

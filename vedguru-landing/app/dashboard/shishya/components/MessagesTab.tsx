"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, ArrowLeft, MessageCircle } from "lucide-react";
import { MESSAGE_THREADS, type Thread, type Message } from "../data";

export default function MessagesTab() {
  const [threads, setThreads]       = useState<Thread[]>(MESSAGE_THREADS);
  const [activeThread, setActiveThread] = useState<Thread | null>(null);
  const [input, setInput]           = useState("");
  const bottomRef                   = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change or thread opens
  useEffect(() => {
    if (activeThread) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }, [activeThread?.messages.length, activeThread?.id]);

  const openThread = (thread: Thread) => {
    // Mark as read
    setThreads((prev) =>
      prev.map((t) => (t.id === thread.id ? { ...t, unread: 0 } : t))
    );
    setActiveThread({ ...thread, unread: 0 });
    setInput("");
  };

  const sendMessage = () => {
    const text = input.trim();
    if (!text || !activeThread) return;
    const newMsg: Message = {
      id: `msg-${Date.now()}`,
      from: "me",
      text,
      time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
      date: "Today",
    };
    const updated: Thread = {
      ...activeThread,
      messages: [...activeThread.messages, newMsg],
      lastMessage: text,
      lastTime: "Just now",
    };
    setActiveThread(updated);
    setThreads((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
    setInput("");

    // Mock auto-reply after 1.5s
    if (activeThread.role === "admin") {
      setTimeout(() => {
        const reply: Message = {
          id: `msg-${Date.now() + 1}`,
          from: "other",
          text: "Thank you for your message. Our team will get back to you shortly. 🙏",
          time: new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }),
          date: "Today",
        };
        setActiveThread((prev) => prev ? { ...prev, messages: [...prev.messages, reply] } : prev);
        setThreads((prev) => prev.map((t) =>
          t.id === activeThread.id ? { ...t, messages: [...t.messages, reply], lastMessage: reply.text, lastTime: "Just now" } : t
        ));
      }, 1500);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  // Group messages by date
  const groupByDate = (messages: Message[]) => {
    const groups: { date: string; messages: Message[] }[] = [];
    messages.forEach((msg) => {
      const last = groups[groups.length - 1];
      if (last && last.date === msg.date) {
        last.messages.push(msg);
      } else {
        groups.push({ date: msg.date, messages: [msg] });
      }
    });
    return groups;
  };

  return (
    <div className="flex flex-col gap-5">
      <AnimatePresence mode="wait">
        {/* ── Thread list ── */}
        {!activeThread && (
          <motion.div
            key="threads"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4"
          >
            <div>
              <h3 className="font-display text-xl mb-1" style={{ color: "var(--maroon)" }}>
                <MessageCircle size={17} className="inline mr-2" style={{ color: "var(--saffron)" }} />
                Messages
              </h3>
              <p className="font-body text-sm" style={{ color: "var(--text-muted)" }}>
                Chat directly with your guru or contact support.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {threads.map((thread, i) => (
                <motion.button
                  key={thread.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08 }}
                  onClick={() => openThread(thread)}
                  className="card p-4 text-left flex items-center gap-4 transition-all duration-200 w-full"
                  style={{ cursor: "pointer", background: "#fff" }}
                >
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl"
                      style={{
                        background: thread.role === "guru"
                          ? "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))"
                          : "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
                        border: `2px solid ${thread.role === "guru" ? "var(--border-gold)" : "#BFDBFE"}`,
                      }}>
                      {thread.emoji}
                    </div>
                    {/* Online dot */}
                    <div className="absolute bottom-0.5 right-0.5 w-3 h-3 rounded-full border-2 border-white"
                      style={{ background: "#22C55E" }} />
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-0.5">
                      <div className="flex items-center gap-2">
                        <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>
                          {thread.name}
                        </p>
                        <span className="font-body text-xs px-2 py-0.5 rounded-full capitalize"
                          style={{
                            background: thread.role === "guru" ? "var(--gold-pale)" : "#EFF6FF",
                            color: thread.role === "guru" ? "var(--gold)" : "#2563EB",
                          }}>
                          {thread.role}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-body text-xs" style={{ color: "var(--text-muted)" }}>
                          {thread.lastTime}
                        </span>
                        {thread.unread > 0 && (
                          <span className="w-5 h-5 rounded-full flex items-center justify-center font-body text-xs font-bold text-white"
                            style={{ background: "var(--saffron)" }}>
                            {thread.unread}
                          </span>
                        )}
                      </div>
                    </div>
                    <p className="font-body text-sm truncate" style={{ color: "var(--text-muted)" }}>
                      {thread.lastMessage}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Active chat ── */}
        {activeThread && (
          <motion.div
            key="chat"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col"
            style={{ height: "calc(100vh - 220px)", minHeight: "500px" }}
          >
            {/* Chat header */}
            <div className="flex items-center gap-3 pb-4 border-b mb-4 flex-shrink-0"
              style={{ borderColor: "var(--border-gold)" }}>
              <button
                onClick={() => setActiveThread(null)}
                className="p-2 rounded-xl flex-shrink-0"
                style={{ background: "var(--cream)", border: "none", cursor: "pointer", color: "var(--text-muted)" }}
              >
                <ArrowLeft size={16} />
              </button>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                style={{
                  background: activeThread.role === "guru"
                    ? "linear-gradient(135deg, var(--saffron-pale), var(--gold-pale))"
                    : "linear-gradient(135deg, #EFF6FF, #DBEAFE)",
                  border: `2px solid ${activeThread.role === "guru" ? "var(--border-gold)" : "#BFDBFE"}`,
                }}>
                {activeThread.emoji}
              </div>
              <div>
                <p className="font-body font-semibold text-sm" style={{ color: "var(--text-dark)" }}>
                  {activeThread.name}
                </p>
                <p className="font-body text-xs" style={{ color: "#22C55E" }}>● Online</p>
              </div>
            </div>

            {/* Messages area */}
            <div className="flex-1 overflow-y-auto flex flex-col gap-1 pr-1">
              {groupByDate(activeThread.messages).map((group) => (
                <div key={group.date}>
                  {/* Date separator */}
                  <div className="flex items-center gap-3 my-3">
                    <div className="flex-1 h-px" style={{ background: "var(--border-gold)" }} />
                    <span className="font-body text-xs px-3 py-1 rounded-full flex-shrink-0"
                      style={{ background: "var(--cream)", color: "var(--text-muted)", border: "1px solid var(--border-gold)" }}>
                      {group.date}
                    </span>
                    <div className="flex-1 h-px" style={{ background: "var(--border-gold)" }} />
                  </div>

                  {group.messages.map((msg, i) => {
                    const isMe = msg.from === "me";
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: i * 0.02 }}
                        className={`flex mb-1.5 ${isMe ? "justify-end" : "justify-start"}`}
                      >
                        {/* Other avatar */}
                        {!isMe && (
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0 self-end mb-1"
                            style={{ background: "var(--cream)", border: "1px solid var(--border-gold)" }}>
                            {activeThread.emoji}
                          </div>
                        )}

                        <div className={`flex flex-col ${isMe ? "items-end" : "items-start"} max-w-[78%]`}>
                          <div className="px-4 py-2.5 rounded-2xl font-body text-sm leading-relaxed"
                            style={{
                              background: isMe
                                ? "linear-gradient(135deg, var(--saffron), var(--saffron-light))"
                                : "#fff",
                              color: isMe ? "#fff" : "var(--text-dark)",
                              border: isMe ? "none" : "1.5px solid var(--border-gold)",
                              borderBottomRightRadius: isMe ? "4px" : "16px",
                              borderBottomLeftRadius: isMe ? "16px" : "4px",
                              boxShadow: isMe ? "0 2px 12px rgba(232,100,12,0.25)" : "var(--shadow-card)",
                            }}>
                            {msg.text}
                          </div>
                          <span className="font-body text-xs mt-1 px-1"
                            style={{ color: "var(--text-muted)" }}>
                            {msg.time}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input area */}
            <div className="flex items-end gap-3 pt-4 border-t flex-shrink-0"
              style={{ borderColor: "var(--border-gold)" }}>
              <textarea
                rows={1}
                placeholder={`Message ${activeThread.name}...`}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 px-4 py-3 rounded-2xl font-body text-sm outline-none resize-none"
                style={{
                  background: "#fff",
                  border: "1.5px solid var(--border-gold)",
                  color: "var(--text-dark)",
                  fontFamily: "var(--font-body)",
                  maxHeight: "120px",
                }}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim()}
                className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200"
                style={{
                  background: input.trim()
                    ? "linear-gradient(135deg, var(--saffron), var(--saffron-light))"
                    : "var(--cream)",
                  border: "none",
                  cursor: input.trim() ? "pointer" : "not-allowed",
                  color: input.trim() ? "#fff" : "var(--border-gold)",
                  boxShadow: input.trim() ? "0 4px 12px rgba(232,100,12,0.3)" : "none",
                }}
              >
                <Send size={16} />
              </button>
            </div>
            <p className="font-body text-xs text-center mt-2" style={{ color: "var(--text-muted)" }}>
              Press Enter to send · Shift+Enter for new line
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

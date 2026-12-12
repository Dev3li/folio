"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

const botReplies = [
  "That's interesting! Tell me more.",
  "I see what you mean. Great point!",
  "I've been working on something similar lately.",
  "Thanks for sharing that with me.",
  "That's a great question! Let me think...",
  "I really enjoy building things with React.",
  "Have you tried using Tailwind CSS? It's amazing.",
  "I'd love to collaborate on a project sometime.",
];

const initialMessages = [
  {
    id: 1,
    from: "bot",
    text: "Hey there! Welcome to the chat.",
    time: new Date(),
    seen: true,
  },
  {
    id: 2,
    from: "bot",
    text: "Feel free to say anything — I reply with fake messages for now.",
    time: new Date(),
    seen: true,
  },
];

function timeStr(d) {
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function Chat() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [actionMsgId, setActionMsgId] = useState(null);
  const [userName, setUserName] = useState("");
  const endRef = useRef(null);
  const menuRef = useRef(null);
  const actionRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handler = (e) => {
      if (e.target.closest("[data-menu-btn]")) return;
      if (actionRef.current && !actionRef.current.contains(e.target))
        setActionMsgId(null);
      if (menuRef.current && !menuRef.current.contains(e.target))
        setMenuOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const send = () => {
    if (!input.trim()) return;
    if (editingId) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === editingId ? { ...m, text: input.trim(), edited: true } : m,
        ),
      );
      setEditingId(null);
    } else {
      const userMsg = {
        id: Date.now(),
        from: "me",
        text: input.trim(),
        time: new Date(),
        seen: false,
      };
      setMessages((prev) => [...prev, userMsg]);
      setTimeout(
        () => {
          const botMsg = {
            id: Date.now() + 1,
            from: "bot",
            text: botReplies[Math.floor(Math.random() * botReplies.length)],
            time: new Date(),
            seen: true,
          };
          setMessages((prev) => [...prev, botMsg]);
          setMessages((prev) =>
            prev.map((m) => (m.id === userMsg.id ? { ...m, seen: true } : m)),
          );
        },
        800 + Math.random() * 600,
      );
    }
    setInput("");
  };

  const login = () => {
    const name = prompt("Enter your name:") || "Guest";
    setUserName(name);
    setLoggedIn(true);
    const welcome = {
      id: Date.now(),
      from: "bot",
      text: `Welcome, ${name}! 👋`,
      time: new Date(),
      seen: true,
    };
    setMessages((prev) => [...prev, welcome]);
  };

  const logout = () => {
    setLoggedIn(false);
    setUserName("");
    setMenuOpen(false);
  };

  const deleteMsg = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setActionMsgId(null);
  };

  const startEdit = (msg) => {
    setInput(msg.text);
    setEditingId(msg.id);
    setActionMsgId(null);
  };

  const deleteChat = () => {
    if (window.confirm("Delete all messages?")) {
      setMessages(initialMessages);
      setEditingId(null);
    }
    setMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-[var(--color-paper)] flex flex-col pt-14">
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full border-x border-ink/8 relative">
        {/* top bar */}
        <div className="flex items-center gap-3 px-6 py-4 border-b border-ink/10 bg-[var(--color-paper)]/80 backdrop-blur-sm relative">
          <div className="w-10 h-10 rounded-full sketch-border bg-[var(--color-accent-light)] flex items-center justify-center font-hand text-lg text-ink shrink-0">
            {loggedIn ? userName[0]?.toUpperCase() || "?" : "?"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-hand text-lg text-ink truncate">
              {loggedIn ? userName : "Guest"}
            </p>
            <p
              className={`font-hand text-xs ${loggedIn ? "text-green-600" : "text-ink-light"}`}
            >
              {loggedIn ? "Online" : "Not logged in"}
            </p>
          </div>
          <button
            data-menu-btn
            onClick={() => setMenuOpen(!menuOpen)}
            className="font-hand text-lg text-ink-light hover:text-ink transition-colors px-2"
          >
            ☰
          </button>

          {/* dropdown menu */}
          {menuOpen && (
            <div
              ref={menuRef}
              className="absolute top-full right-4 w-52 bg-[var(--color-paper)] sketch-border shadow-lg z-20 py-2"
            >
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block px-5 py-2.5 font-hand text-base text-ink-light hover:text-ink hover:bg-[var(--color-accent-light)] no-underline transition-colors"
              >
                ← Portfolio
              </Link>
              {loggedIn ? (
                <button
                  onClick={logout}
                  className="w-full text-left px-5 py-2.5 font-hand text-base text-ink-light hover:text-ink hover:bg-[var(--color-accent-light)] transition-colors"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={() => {
                    login();
                    setMenuOpen(false);
                  }}
                  className="w-full text-left px-5 py-2.5 font-hand text-base text-ink-light hover:text-ink hover:bg-[var(--color-accent-light)] transition-colors"
                >
                  Login
                </button>
              )}
              <div className="h-[1px] bg-ink/8 mx-4 my-1" />
              <button
                onClick={deleteChat}
                className="w-full text-left px-5 py-2.5 font-hand text-base text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
              >
                Delete chat
              </button>
              <div className="px-5 pt-3 pb-1">
                <p className="font-hand text-[10px] text-ink-light">
                  Chat v1.0
                </p>
                <p className="font-hand text-[10px] text-ink-light">
                  Built with React
                </p>
              </div>
            </div>
          )}
        </div>

        {/* messages */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          {!loggedIn && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-sm">
                <p className="font-hand text-2xl text-ink mb-2">
                  You&apos;re not logged in
                </p>
                <p className="font-hand text-sm text-ink-light mb-6">
                  Login to start chatting and see the full experience.
                </p>
                <button
                  onClick={login}
                  className="btn-hand px-8 py-3 font-hand text-lg text-ink"
                >
                  Login
                </button>
              </div>
            </div>
          )}

          {loggedIn &&
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"} relative group`}
              >
                <div
                  className={`max-w-[75%] ${msg.from === "me" ? "items-end" : "items-start"} flex flex-col`}
                >
                  {/* name */}
                  <span className="font-hand text-[11px] text-ink-light mb-1 px-1">
                    {msg.from === "me" ? userName || "You" : "Bot"}
                  </span>

                  {/* bubble */}
                  <div className="relative">
                    <div
                      className={`px-4 py-3 sketch-border ${
                        msg.from === "me"
                          ? "bg-[var(--color-accent-light)]"
                          : "bg-white"
                      }`}
                    >
                      <p className="font-hand text-sm leading-relaxed text-ink pr-5">
                        {msg.text}
                      </p>
                    </div>

                    {/* actions button */}
                    {msg.from === "me" && (
                      <button
                        onClick={() =>
                          setActionMsgId(actionMsgId === msg.id ? null : msg.id)
                        }
                        className="absolute top-2 right-2 w-5 h-5 flex items-center justify-center text-ink-light hover:text-ink opacity-0 group-hover:opacity-100 transition-opacity text-xs leading-none"
                      >
                        ⋯
                      </button>
                    )}

                    {/* actions dropdown */}
                    {actionMsgId === msg.id && (
                      <div
                        ref={actionRef}
                        className="absolute top-8 right-0 w-28 bg-[var(--color-paper)] sketch-border shadow-lg z-20 py-1"
                      >
                        <button
                          onClick={() => startEdit(msg)}
                          className="w-full text-left px-4 py-2 font-hand text-sm text-ink-light hover:text-ink hover:bg-[var(--color-accent-light)] transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteMsg(msg.id)}
                          className="w-full text-left px-4 py-2 font-hand text-sm text-red-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>

                  {/* footer: time + seen + edited */}
                  <div className="flex items-center gap-1.5 mt-1 px-1">
                    <span className="font-hand text-[10px] text-ink-light">
                      {msg.time ? timeStr(msg.time) : ""}
                    </span>
                    {msg.edited && (
                      <span className="font-hand text-[10px] text-ink-light">
                        edited
                      </span>
                    )}
                    {msg.from === "me" && (
                      <span
                        className={`font-hand text-[10px] ${msg.seen ? "text-[var(--color-accent)]" : "text-ink-light"}`}
                      >
                        {msg.seen ? "✓✓" : "✓"}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          <div ref={endRef} />
        </div>

        {/* input */}
        {loggedIn && (
          <div className="border-t border-ink/10 px-6 py-4 bg-[var(--color-paper)]/80">
            {editingId && (
              <div className="flex items-center gap-2 mb-3">
                <span className="font-hand text-xs text-[var(--color-accent)]">
                  Editing message
                </span>
                <button
                  onClick={() => {
                    setEditingId(null);
                    setInput("");
                  }}
                  className="font-hand text-xs text-ink-light hover:text-ink transition-colors"
                >
                  Cancel
                </button>
              </div>
            )}
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder={
                  editingId ? "Edit your message..." : "Type a message..."
                }
                className="flex-1 px-4 py-3 sketch-border bg-white font-hand text-sm text-ink placeholder:text-ink-light/40 outline-none"
              />
              <button
                onClick={send}
                className="btn-hand px-5 py-3 font-hand text-base text-ink shrink-0 flex items-center gap-2"
              >
                {editingId ? (
                  "Save"
                ) : (
                  <>
                    Send
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M1 8L15 1L10 15L7 9L1 8Z" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { MessageSquare, X } from "lucide-react";

/**
 * Structural placeholder for the future AI chatbot.
 * The panel and open/close state are fully wired; it just calls
 * /api/chat, which currently returns a "not enabled yet" response.
 * To go live: implement the provider calls in src/app/api/chat/route.ts
 * and this component needs no changes.
 */
export default function ChatBotStub() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="card mb-3 w-72 p-4 text-sm shadow-2xl">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest text-signal">
              claxen-bot
            </span>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <p className="text-muted">
            The assistant isn&apos;t switched on yet. In the meantime, reach
            Claxen directly via the contact page.
          </p>
        </div>
      )}
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Open chat"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-signal/40 bg-surface text-signal shadow-lg transition-transform hover:scale-105"
      >
        <MessageSquare className="h-5 w-5" />
      </button>
    </div>
  );
}

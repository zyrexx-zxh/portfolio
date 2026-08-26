"use client";

import { useState, FormEvent } from "react";
import { contact } from "@/data/site";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${name || "your site"}`);
    const body = encodeURIComponent(
      `${message}\n\n— ${name}\n${email}`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div>
        <label htmlFor="name" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-muted">
          name
        </label>
        <input
          id="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-md border border-line bg-surface2 px-3 py-2.5 text-ink outline-none focus-visible:border-signal"
          placeholder="Your name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-muted">
          email
        </label>
        <input
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-md border border-line bg-surface2 px-3 py-2.5 text-ink outline-none focus-visible:border-signal"
          placeholder="you@example.com"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block font-mono text-xs uppercase tracking-widest text-muted">
          message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full resize-none rounded-md border border-line bg-surface2 px-3 py-2.5 text-ink outline-none focus-visible:border-signal"
          placeholder="What are you looking to build?"
        />
      </div>

      <button
        type="submit"
        className="mt-2 flex items-center justify-center gap-2 rounded-md bg-signal px-5 py-3 font-mono text-sm font-medium text-base transition-opacity hover:opacity-90"
      >
        Send message <Send className="h-4 w-4" />
      </button>
    </form>
  );
}

"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/site";

const BOOT_LINES = [
  "$ initializing claxen.dev",
  "$ loading modules: web-dev, automation, backend",
  `$ status: online — based in ${profile.location}`,
  "$ ready.",
];

export default function TerminalHero() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= BOOT_LINES.length) {
      setDone(true);
      return;
    }
    const full = BOOT_LINES[lineIndex];
    if (currentText.length < full.length) {
      const t = setTimeout(
        () => setCurrentText(full.slice(0, currentText.length + 1)),
        18
      );
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setVisibleLines((v) => [...v, full]);
      setCurrentText("");
      setLineIndex((i) => i + 1);
    }, 260);
    return () => clearTimeout(t);
  }, [currentText, lineIndex]);

  return (
    <div className="card border-glow mx-auto w-full max-w-2xl px-6 py-5 text-left font-mono text-sm">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-muted">claxen — zsh</span>
      </div>
      <div className="space-y-1.5">
        {visibleLines.map((line, i) => (
          <p key={i} className="text-signal/90">
            {line}
          </p>
        ))}
        {!done && (
          <p className="text-signal/90">
            {currentText}
            <span className="ml-0.5 inline-block h-4 w-2 animate-blink bg-signal align-middle" />
          </p>
        )}
      </div>
    </div>
  );
}

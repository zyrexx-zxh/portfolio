"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, TerminalSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "home" },
  { href: "/work", label: "work" },
  { href: "/about", label: "about" },
  { href: "/contact", label: "contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-base/80 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-lg font-medium tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          <TerminalSquare className="h-5 w-5 text-signal" aria-hidden />
          claxen<span className="text-signal">.dev</span>
        </Link>

        <div className="hidden items-center gap-8 font-mono text-sm md:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative py-1 text-muted transition-colors hover:text-ink",
                  active && "text-signal"
                )}
              >
                {active && <span className="mr-1 text-signal">/</span>}
                {link.label}
              </Link>
            );
          })}
        </div>

        <button
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-line/60 bg-base px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4 font-mono text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "text-muted transition-colors hover:text-ink",
                  pathname === link.href && "text-signal"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

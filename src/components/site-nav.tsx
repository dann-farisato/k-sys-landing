"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Wordmark } from "./wordmark";

const LINKS = [
  { href: "#modules", label: "Modules" },
  { href: "#proof", label: "Proof" },
  { href: "#pricing", label: "Pricing" },
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b hair bg-night/85 backdrop-blur-md">
      <div className="flex items-center justify-between px-5 py-5 sm:px-8">
        <a href="#top" aria-label="K—System — home">
          <Wordmark className="text-xl" />
        </a>

        <nav className="hidden items-center gap-10 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="draw label text-bone-soft transition-colors hover:text-bone"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#demo"
            className="fill group flex items-center gap-2.5 border border-bone/25 px-6 py-3.5 label"
          >
            [ Book a demo ]
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="text-bone-soft md:hidden"
        >
          {open ? (
            <X strokeWidth={1.25} className="size-6" />
          ) : (
            <Menu strokeWidth={1.25} className="size-6" />
          )}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t hair md:hidden">
          {[...LINKS, { href: "#demo", label: "Book a demo" }].map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b hair px-5 py-6 display-caps text-2xl last:border-b-0"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

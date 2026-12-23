"use client";

import { useState } from "react";
import Image from "next/image";
import { LOGO_URL } from "@/lib/data";

export default function Header() {
  const [lang, setLang] = useState<"en" | "es">("en");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-20 w-full">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4">
        {/* Left Nav */}
        <div className="flex items-center gap-6">
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
            <a href="#wardrobe" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white">
              Arenas
            </a>
            <a href="#craft" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white">
              Bespoke
            </a>
            <a href="#locations" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white">
              Locations
            </a>
            <a href="#perspectives" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white">
              Journal
            </a>
          </nav>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase"
            aria-label="Toggle menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        {/* Center Logo */}
        <a href="#top" className="flex flex-col items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
          <Image
            src={LOGO_URL}
            alt="Suarez Bespoke Tailors Crest"
            width={48}
            height={48}
            className="h-12 w-auto object-contain invert contrast-150 brightness-125 mix-blend-screen"
            priority
            unoptimized
          />
        </a>

        {/* Right */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-1 font-body text-[11px] leading-[14px] tracking-[1.6px] font-medium">
            <button
              onClick={() => setLang("en")}
              className={lang === "en" ? "text-white border-b border-white pb-0.5" : "text-white/70 hover:text-white pb-0.5"}
            >
              EN
            </button>
            <span className="text-white/40">/</span>
            <button
              onClick={() => setLang("es")}
              className={lang === "es" ? "text-white border-b border-white pb-0.5" : "text-white/70 hover:text-white pb-0.5"}
            >
              ES
            </button>
          </div>
          <a href="#faq" className="hidden md:inline-block font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white">
            FAQ
          </a>
          <a
            href="#commission"
            className="inline-flex items-center gap-2 text-white border border-white/60 px-4 py-2 hover:bg-white hover:text-huntsman-obsidian"
          >
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Appointment</span>
          </a>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="lg:hidden absolute top-20 left-0 right-0 bg-black/95 backdrop-blur-md border-t border-white/10 z-50">
          <div className="flex flex-col p-6 gap-4">
            {["wardrobe", "craft", "locations", "perspectives", "faq", "commission"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setMobileOpen(false)}
                className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase hover:text-white py-2"
              >
                {id === "wardrobe" ? "Arenas" : id === "craft" ? "Bespoke" : id === "perspectives" ? "Journal" : id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { heroArenas } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import Header from "./Header";

const AUTOPLAY_MS = 6000;

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const { t } = useLang();

  const handleArenaSwitch = useCallback((idx: number) => {
    setActiveIdx(idx);
    setPaused(true);
    // Resume autoplay after 12s of inactivity
    setTimeout(() => setPaused(false), 12000);
  }, []);

  // Auto-rotate arenas
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % heroArenas.length);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused]);

  return (
    <section id="top" className="relative min-h-[100dvh] flex flex-col justify-between overflow-hidden bg-huntsman-obsidian">
      {heroArenas.map((a, i) => (
        <Image key={i} src={a.img} alt={a.alt} fill className={`object-cover object-center transition-opacity duration-1000 ${i === activeIdx ? "opacity-100" : "opacity-0"}`} priority={i === 0} sizes="100vw" unoptimized />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75" />

      <Header />

      <a href="#commission" className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-huntsman-oxblood text-white px-2 py-6 items-center justify-center hover:bg-huntsman-obsidian transition-colors" style={{ writingMode: "vertical-rl" }}>
        <span className="font-body text-[11px] leading-[14px] tracking-[1.6px] font-medium uppercase">{t("nav.privateFitting")}</span>
      </a>

      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-5 mt-auto pb-14 pt-20">
        <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-white/80 uppercase">{t(`hero.${activeIdx}.eyebrow`)}</span>
        <h1 className="font-display text-4xl md:text-[60px] md:leading-[66px] md:tracking-[-0.5px] text-white text-balance">{t(`hero.${activeIdx}.title`)}</h1>
        <p className="font-body text-[15px] leading-7 text-white/80 max-w-xl text-pretty">{t(`hero.${activeIdx}.sub`)}</p>
        <a href="#commission" className="mt-3 px-10 py-4 border border-white/70 text-white hover:bg-white hover:text-huntsman-obsidian inline-block transition-all duration-300">
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("hero.cta")}</span>
        </a>
      </div>

      {/* Arena tabs with progress indicators */}
      <div className="relative z-10 w-full border-t border-white/15">
        <div className="max-w-[1360px] mx-auto grid grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => handleArenaSwitch(i)}
              className={`relative text-center px-4 py-5 transition-colors overflow-hidden ${
                i === activeIdx ? "bg-white/10" : "hover:bg-white/5"
              } ${i < 3 ? "border-r border-white/10" : ""}`}
            >
              {/* Auto-play progress bar */}
              {i === activeIdx && !paused && (
                <span
                  className="absolute bottom-0 left-0 h-[2px] bg-white/60"
                  style={{
                    animation: `progress ${AUTOPLAY_MS}ms linear`,
                    width: "100%",
                  }}
                />
              )}
              {i === activeIdx && paused && (
                <span className="absolute bottom-0 left-0 h-[2px] bg-white/40 w-full" />
              )}
              <span className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block ${
                i === activeIdx ? "text-white" : "text-white/50"
              }`}>{t(`hero.tab.${i}`)}</span>
            </button>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
}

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
    setTimeout(() => setPaused(false), 12000);
  }, []);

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

      {/* Side CTA — desktop only */}
      <a href="#commission" className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-huntsman-oxblood text-white px-2 py-6 items-center justify-center hover:bg-huntsman-obsidian transition-colors" style={{ writingMode: "vertical-rl" }}>
        <span className="font-body text-[11px] leading-[14px] tracking-[1.6px] font-medium uppercase">{t("nav.privateFitting")}</span>
      </a>

      {/* Hero content — optimized for mobile readability */}
      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-4 text-center flex flex-col items-center gap-4 sm:gap-5 mt-auto pb-8 sm:pb-14 pt-20">
        <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-white/80 uppercase">{t(`hero.${activeIdx}.eyebrow`)}</span>
        <h1 className="font-display text-[32px] leading-[38px] sm:text-4xl md:text-[60px] md:leading-[66px] md:tracking-[-0.5px] text-white text-balance">{t(`hero.${activeIdx}.title`)}</h1>
        <p className="font-body text-[14px] leading-[24px] sm:text-[15px] sm:leading-7 text-white/80 max-w-xl text-pretty">{t(`hero.${activeIdx}.sub`)}</p>
        <a href="#commission" className="mt-2 sm:mt-3 px-8 sm:px-10 py-3.5 sm:py-4 border border-white/70 text-white hover:bg-white hover:text-huntsman-obsidian active:scale-95 inline-block transition-all duration-300">
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("hero.cta")}</span>
        </a>
      </div>

      {/* Arena tabs — scrollable on mobile */}
      <div className="relative z-10 w-full border-t border-white/15">
        <div className="max-w-[1360px] mx-auto flex lg:grid lg:grid-cols-4 overflow-x-auto scrollbar-hide">
          {[0, 1, 2, 3].map((i) => (
            <button
              key={i}
              onClick={() => handleArenaSwitch(i)}
              className={`relative text-center px-4 py-4 sm:py-5 transition-colors overflow-hidden shrink-0 min-w-[140px] flex-1 ${
                i === activeIdx ? "bg-white/10" : "hover:bg-white/5 active:bg-white/10"
              } ${i < 3 ? "border-r border-white/10" : ""}`}
            >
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
              <span className={`font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[1.5px] sm:tracking-[2px] font-semibold uppercase block whitespace-nowrap ${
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

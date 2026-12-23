"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { heroArenas } from "@/lib/data";
import Header from "./Header";

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const arena = heroArenas[activeIdx];

  const handleArenaSwitch = useCallback((idx: number) => {
    setActiveIdx(idx);
  }, []);

  return (
    <section id="top" className="relative min-h-[680px] flex flex-col justify-between overflow-hidden bg-huntsman-obsidian">
      {/* Background Image with crossfade */}
      {heroArenas.map((a, i) => (
        <Image
          key={i}
          src={a.img}
          alt={a.alt}
          fill
          className={`object-cover object-center transition-opacity duration-700 ${i === activeIdx ? "opacity-100" : "opacity-0"}`}
          priority={i === 0}
          sizes="100vw"
          unoptimized
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/45 to-black/80" />

      <Header />

      {/* Pinned Side Tab (Desktop) */}
      <a
        href="#commission"
        className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-huntsman-oxblood text-white px-2 py-6 items-center justify-center hover:bg-huntsman-obsidian"
        style={{ writingMode: "vertical-rl" }}
      >
        <span className="font-body text-[11px] leading-[14px] tracking-[1.6px] font-medium uppercase">
          Private Fitting
        </span>
      </a>

      {/* Hero Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4 mt-auto pb-12 pt-12">
        <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase">
          {arena.eyebrow}
        </span>
        <h1 className="font-display text-4xl md:text-[56px] md:leading-[62px] md:tracking-[-0.5px] text-white text-balance">
          {arena.title}
        </h1>
        <p className="font-body text-[15px] leading-6 text-white/85 max-w-xl text-pretty">
          {arena.sub}
        </p>
        <a
          href="#commission"
          className="mt-2 px-8 py-4 border border-white text-white hover:bg-white hover:text-huntsman-obsidian inline-block"
        >
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
            Commission This Look
          </span>
        </a>
      </div>

      {/* Arena Switcher Strip */}
      <div className="relative z-10 w-full border-t border-white/15 bg-black/50">
        <div className="max-w-[1360px] mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/15">
          {heroArenas.map((a, i) => (
            <button
              key={i}
              onClick={() => handleArenaSwitch(i)}
              className={`text-center px-4 py-4 border-t-2 transition-colors ${
                i === activeIdx
                  ? "border-white bg-white/10"
                  : "border-transparent hover:bg-white/5"
              }`}
            >
              <span
                className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block ${
                  i === activeIdx ? "text-white" : "text-white/75"
                }`}
              >
                {a.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

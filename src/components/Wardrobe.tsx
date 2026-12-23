"use client";

import Image from "next/image";
import { wardrobeCards } from "@/lib/data";

export default function Wardrobe() {
  return (
    <section id="wardrobe" className="py-20 bg-huntsman-white">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase block mb-1">
              Bespoke Commissions
            </span>
            <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
              The Modern Gentleman&rsquo;s Wardrobe
            </h2>
          </div>
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
            Cut to Order &middot; No Ready-to-Wear
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {wardrobeCards.map((card, i) => (
            <a
              key={i}
              href="#commission"
              className="group relative aspect-[3/4] overflow-hidden flex items-end justify-center text-center"
            >
              <Image
                src={card.img}
                alt={card.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="relative z-10 p-6 flex flex-col items-center gap-1">
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/80 uppercase">
                  {card.fabric}
                </span>
                <h3 className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-white">
                  {card.title}
                </h3>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase underline underline-offset-4 mt-1">
                  {card.cta}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

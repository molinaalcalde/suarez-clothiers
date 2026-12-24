"use client";

import Image from "next/image";
import { wardrobeCards } from "@/lib/data";
import { useLang } from "@/lib/LangContext";

export default function Wardrobe() {
  const { t } = useLang();

  return (
    <section id="wardrobe" className="py-16 sm:py-20 bg-huntsman-white">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4 mb-8">
          <div>
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase block mb-1">{t("wardrobe.eyebrow")}</span>
            <h2 className="font-display text-[26px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">{t("wardrobe.title")}</h2>
          </div>
          <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("wardrobe.tagline")}</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {wardrobeCards.map((card, i) => (
            <a key={i} href="#commission" className="group relative aspect-[3/4] overflow-hidden flex items-end justify-center text-center active:scale-[0.98] transition-transform">
              <Image src={card.img} alt={card.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw" unoptimized />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <div className="relative z-10 p-4 sm:p-6 flex flex-col items-center gap-0.5 sm:gap-1">
                <span className="font-body text-[9px] sm:text-[11px] leading-[14px] tracking-[1.5px] sm:tracking-[2px] font-semibold text-white/80 uppercase">{t(`wardrobe.${i}.fabric`)}</span>
                <h3 className="font-display text-lg sm:text-2xl leading-6 sm:leading-[30px] tracking-[-0.1px] text-white">{t(`wardrobe.${i}.title`)}</h3>
                <span className="font-body text-[9px] sm:text-[11px] leading-[14px] tracking-[1.5px] sm:tracking-[2px] font-semibold text-white uppercase underline underline-offset-4 mt-1">{t(`wardrobe.${i}.cta`)}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

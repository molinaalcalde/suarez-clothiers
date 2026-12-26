"use client";

import Image from "next/image";
import { locationCards } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function Locations() {
  const { t } = useLang();

  return (
    <section id="locations" className="py-16 sm:py-20 bg-huntsman-white border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8">
        <ScrollReveal>
          <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12 flex flex-col gap-1">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("locations.eyebrow")}</span>
            <h2 className="font-display text-[26px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">{t("locations.title")}</h2>
            <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate mt-1">{t("locations.description")}</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
          {locationCards.map((loc, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <a href="#commission" className="group flex flex-col gap-2 active:scale-[0.98] transition-transform">
                <div className="aspect-[16/10] sm:aspect-[4/3] bg-huntsman-ivory overflow-hidden relative">
                  <Image src={loc.img} alt={loc.alt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
                </div>
                <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase mt-1">{t(`locations.${i}.schedule`)}</span>
                <h3 className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t(`locations.${i}.title`)}</h3>
                <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 group-hover:text-huntsman-oxblood w-fit">{t("locations.findMore")}</span>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

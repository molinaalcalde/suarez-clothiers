"use client";

import Image from "next/image";
import { CRAFT_IMG } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function CraftBanner() {
  const { lang, t } = useLang();

  return (
    <section id="craft" className="relative min-h-[400px] sm:min-h-[440px] flex items-center justify-center text-center overflow-hidden bg-huntsman-obsidian">
      <Image src={CRAFT_IMG} alt="Master tailor Suarez inspecting bespoke lapel construction" fill className="object-cover object-center" sizes="100vw" />
      <div className="absolute inset-0 bg-black/55" />
      <ScrollReveal className="relative z-10 max-w-2xl mx-auto px-5 sm:px-4 flex flex-col items-center gap-4 py-16 sm:py-20">
        <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/90 uppercase">{t("craft.eyebrow")}</span>
        <h2 className="font-display text-[32px] leading-[38px] sm:text-4xl md:text-[56px] md:leading-[62px] md:tracking-[-0.5px] text-white">{t("craft.title")}</h2>
        <p className="font-body text-[14px] sm:text-[15px] leading-6 text-white/85 max-w-lg">{t("craft.description")}</p>
        <div className="flex items-center gap-4 mt-1">
          <a href="/the-craft" className="px-8 py-3.5 sm:py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian active:scale-95 transition-all">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{lang === "es" ? "Descubrir El Oficio" : "Discover The Craft"}</span>
          </a>
          <a href="#commission" className="px-8 py-3.5 sm:py-4 border border-white text-white hover:bg-white hover:text-huntsman-obsidian active:scale-95 transition-all">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("craft.cta")}</span>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

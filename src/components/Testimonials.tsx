"use client";

import { useState } from "react";
import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function Testimonials() {
  const { t } = useLang();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="perspectives" className="py-16 sm:py-20 bg-huntsman-white border-b border-huntsman-stone">
      <div className="max-w-5xl mx-auto px-5 sm:px-4 md:px-8 text-center">
        <ScrollReveal>
          <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-2">{t("testimonials.eyebrow")}</span>
          <blockquote className="font-display italic text-[24px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian text-balance mb-6">{t(`testimonials.${activeIdx}.quote`)}</blockquote>
          <div className="flex flex-col items-center gap-1 mb-10 sm:mb-12">
            <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">{t(`testimonials.${activeIdx}.name`)}</span>
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t(`testimonials.${activeIdx}.role`)}</span>
          </div>
        </ScrollReveal>

        {/* Testimonial selector — horizontal scroll on mobile */}
        <ScrollReveal delay={0.15}>
        <div className="flex overflow-x-auto scrollbar-hide -mx-5 sm:mx-0 px-5 sm:px-0 gap-0 sm:gap-0 border-t border-huntsman-stone">
          {[0, 1, 2].map((i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              className={`flex-1 min-w-[200px] sm:min-w-0 text-left px-4 sm:px-0 ${i === 0 ? "sm:pr-6" : i === 1 ? "sm:px-6" : "sm:pl-6"} ${i < 2 ? "border-r border-huntsman-stone sm:border-r" : ""} border-t-2 pt-4 pb-2 transition-colors active:bg-huntsman-ivory/50 ${
                i === activeIdx ? "border-huntsman-oxblood" : "border-transparent hover:border-huntsman-stone"
              }`}
            >
              <span className={`font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block ${i === activeIdx ? "text-huntsman-oxblood" : "text-huntsman-slate"}`}>{t(`testimonials.${i}.location`)}</span>
              <span className="font-body text-sm sm:text-base leading-6 font-medium text-huntsman-obsidian block">{t(`testimonials.${i}.name`)}</span>
              <span className="font-body text-[12px] sm:text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t(`testimonials.${i}.garment`)}</span>
            </button>
          ))}
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

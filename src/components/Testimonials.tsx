"use client";

import { useState } from "react";
import { useLang } from "@/lib/LangContext";

export default function Testimonials() {
  const { t } = useLang();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="perspectives" className="py-20 bg-huntsman-white border-b border-huntsman-stone">
      <div className="max-w-5xl mx-auto px-4 md:px-8 text-center">
        <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-2">{t("testimonials.eyebrow")}</span>
        <blockquote className="font-display italic text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian text-balance mb-6">{t(`testimonials.${activeIdx}.quote`)}</blockquote>
        <div className="flex flex-col items-center gap-1 mb-12">
          <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">{t(`testimonials.${activeIdx}.name`)}</span>
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t(`testimonials.${activeIdx}.role`)}</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-huntsman-stone border-t border-huntsman-stone pt-6 text-left">
          {[0, 1, 2].map((i) => (
            <button key={i} onClick={() => setActiveIdx(i)} className={`pb-4 md:pb-0 ${i === 0 ? "md:pr-6" : i === 1 ? "md:px-6" : "md:pl-6"} border-t-2 pt-4 transition-colors ${i === activeIdx ? "border-huntsman-oxblood" : "border-transparent hover:border-huntsman-stone"}`}>
              <span className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block ${i === activeIdx ? "text-huntsman-oxblood" : "text-huntsman-slate"}`}>{t(`testimonials.${i}.location`)}</span>
              <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian block">{t(`testimonials.${i}.name`)}</span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t(`testimonials.${i}.garment`)}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

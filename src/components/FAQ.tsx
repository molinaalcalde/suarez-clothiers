"use client";

import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function FAQ() {
  const { t } = useLang();

  return (
    <section id="faq" className="py-16 sm:py-20 bg-huntsman-white">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        <ScrollReveal className="lg:col-span-4 flex flex-col gap-3 sm:gap-4">
          <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("faq.eyebrow")}</span>
          <h2 className="font-display text-[26px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">{t("faq.title")}</h2>
          <a href="mailto:concierge@suarezclothiers.com" className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 hover:text-huntsman-oxblood w-fit">concierge@suarezclothiers.com</a>
        </ScrollReveal>
        <ScrollReveal delay={0.15} className="lg:col-span-8 border-t border-huntsman-stone">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <details key={i} className="group border-b border-huntsman-stone py-5 sm:py-6" open={i === 0}>
              <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                <span className="font-body text-[14px] sm:text-base leading-6 font-medium text-huntsman-obsidian">{t(`faq.${i}.q`)}</span>
                <span className="material-symbols-outlined text-base text-huntsman-slate group-open:rotate-45 transition-transform shrink-0">add</span>
              </summary>
              <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate pt-2 max-w-2xl">{t(`faq.${i}.a`)}</p>
            </details>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

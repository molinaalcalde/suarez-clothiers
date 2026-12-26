"use client";

import Image from "next/image";
import { useLang } from "@/lib/LangContext";
import { CRAFT_IMG } from "@/lib/data";
import ScrollReveal from "@/components/ScrollReveal";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Image */}
          <ScrollReveal direction="left">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={CRAFT_IMG}
                alt={t("about.imgAlt")}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>

          {/* Copy */}
          <ScrollReveal direction="right">
          <div className="flex flex-col gap-5 sm:gap-6 max-w-lg">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
              {t("about.eyebrow")}
            </span>
            <h2 className="font-display text-[28px] leading-[32px] sm:text-[32px] sm:leading-9 md:text-[44px] md:leading-[50px] md:tracking-[-0.4px] text-huntsman-obsidian">
              {t("about.title")}
            </h2>
            <div className="flex flex-col gap-4">
              <p className="font-body text-[14px] sm:text-[15px] leading-[24px] sm:leading-7 text-huntsman-slate">
                {t("about.p1")}
              </p>
              <p className="font-body text-[14px] sm:text-[15px] leading-[24px] sm:leading-7 text-huntsman-slate">
                {t("about.p2")}
              </p>
              <p className="font-body text-[14px] sm:text-[15px] leading-[24px] sm:leading-7 text-huntsman-slate">
                {t("about.p3")}
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 mt-2 border-t border-huntsman-stone">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="font-display text-[28px] sm:text-[32px] leading-9 text-huntsman-obsidian">
                    {t(`about.stat.${i}.number`)}
                  </span>
                  <span className="font-body text-[9px] sm:text-[11px] leading-[14px] tracking-[1.5px] sm:tracking-[2px] font-semibold text-huntsman-slate uppercase">
                    {t(`about.stat.${i}.label`)}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#commission"
              className="mt-2 inline-flex items-center gap-3 w-fit px-8 py-3.5 sm:py-4 border border-huntsman-obsidian text-huntsman-obsidian hover:bg-huntsman-obsidian hover:text-white active:scale-95 transition-all duration-300"
            >
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                {t("about.cta")}
              </span>
              <span className="material-symbols-outlined text-base">east</span>
            </a>
          </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

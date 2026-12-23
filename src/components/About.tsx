"use client";

import Image from "next/image";
import { useLang } from "@/lib/LangContext";
import { CRAFT_IMG } from "@/lib/data";

export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="py-20 md:py-28 bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={CRAFT_IMG}
              alt={t("about.imgAlt")}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
          </div>

          {/* Copy */}
          <div className="flex flex-col gap-6 max-w-lg">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
              {t("about.eyebrow")}
            </span>
            <h2 className="font-display text-[32px] leading-9 md:text-[44px] md:leading-[50px] md:tracking-[-0.4px] text-huntsman-obsidian">
              {t("about.title")}
            </h2>
            <div className="flex flex-col gap-4">
              <p className="font-body text-[15px] leading-7 text-huntsman-slate">
                {t("about.p1")}
              </p>
              <p className="font-body text-[15px] leading-7 text-huntsman-slate">
                {t("about.p2")}
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 pt-6 mt-2 border-t border-huntsman-stone">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="font-display text-[32px] leading-9 text-huntsman-obsidian">
                    {t(`about.stat.${i}.number`)}
                  </span>
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
                    {t(`about.stat.${i}.label`)}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#commission"
              className="mt-2 inline-flex items-center gap-3 w-fit px-8 py-4 border border-huntsman-obsidian text-huntsman-obsidian hover:bg-huntsman-obsidian hover:text-white transition-all duration-300"
            >
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                {t("about.cta")}
              </span>
              <span className="material-symbols-outlined text-base">east</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

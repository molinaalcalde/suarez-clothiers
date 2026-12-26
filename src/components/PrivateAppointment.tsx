"use client";

import Image from "next/image";
import { APPOINTMENT_IMG } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function PrivateAppointment() {
  const { t } = useLang();

  return (
    <section className="bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        <div className="aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto lg:min-h-[520px] overflow-hidden relative">
          <Image src={APPOINTMENT_IMG} alt="Hand-padded horsehair canvas and Milanese buttonhole detail" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>
        <div className="px-5 sm:px-8 py-14 sm:py-20 md:px-12 flex flex-col justify-center gap-5 sm:gap-6">
          <ScrollReveal>
            <div className="flex flex-col gap-2">
              <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("appointment.eyebrow")}</span>
              <span className="w-8 h-px bg-huntsman-obsidian" />
              <h2 className="font-display text-[26px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">{t("appointment.title")}</h2>
              <p className="font-body text-[14px] sm:text-[15px] leading-6 text-huntsman-slate max-w-md">{t("appointment.description")}</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-huntsman-stone">
            {[1, 2, 3].map((n) => (
              <ScrollReveal key={n} delay={(n - 1) * 0.1}>
                <div className="flex sm:flex-col gap-2 sm:gap-0">
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block shrink-0">{t(`appointment.step${n}.label`)}</span>
                  <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian">{t(`appointment.step${n}.text`)}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div>
            <a href="#commission" className="inline-block px-8 py-3.5 sm:py-4 border border-huntsman-obsidian text-huntsman-obsidian hover:bg-huntsman-obsidian hover:text-white active:scale-95 transition-all">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("appointment.cta")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

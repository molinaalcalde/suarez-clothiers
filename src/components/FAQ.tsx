"use client";

import { faqItems } from "@/lib/data";

export default function FAQ() {
  return (
    <section id="faq" className="py-20 bg-huntsman-white">
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-4 flex flex-col gap-4">
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
            Private Fitting Notes
          </span>
          <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
            Frequently Asked Questions
          </h2>
          <a
            href="mailto:concierge@suarezclothiers.com"
            className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 hover:text-huntsman-oxblood w-fit"
          >
            concierge@suarezclothiers.com
          </a>
        </div>

        <div className="lg:col-span-8 border-t border-huntsman-stone">
          {faqItems.map((item, i) => (
            <details key={i} className="group border-b border-huntsman-stone py-6" open={i === 0}>
              <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">
                  {item.question}
                </span>
                <span className="material-symbols-outlined text-base text-huntsman-slate group-open:rotate-45 transition-transform shrink-0">
                  add
                </span>
              </summary>
              <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate pt-2 max-w-2xl">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

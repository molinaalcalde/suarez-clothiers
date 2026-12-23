"use client";

import { useState, useCallback } from "react";
import { useLang } from "@/lib/LangContext";

type Selections = { garment: string; cloth: string; arena: string; city: string };

const garmentIcons = ["checkroom", "sports_golf", "restaurant", "nightlife"];
const garmentValues = ["Full Bespoke Suit", "Golf & Country Club", "Sport Coat & Trousers", "Evening & Velvet Dinner Jacket"];
const clothValues = ["Loro Piana · 260g Super 150s", "Dormeuil · 310g High-Twist", "Silk Velvet & Barathea", "Curated Swatch Session"];
const cityValues = ["New York / New Jersey", "Palm Beach · Chicago · Dallas · LA"];

export default function CommissionForm() {
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState<Selections>({ garment: garmentValues[0], cloth: "", arena: "", city: "" });
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const pick = useCallback((field: keyof Selections, value: string) => {
    setSelections((prev) => ({ ...prev, [field]: value }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/appointment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...formData, ...selections }) });
    } catch { /* silent */ }
    setSubmitted(true);
    setLoading(false);
  };

  const tabKeys = [
    { num: "01", label: "commission.tab1", sub: "commission.tab1.sub" },
    { num: "02", label: "commission.tab2", sub: "commission.tab2.sub" },
    { num: "03", label: "commission.tab3", sub: "commission.tab3.sub" },
    { num: "04", label: "commission.tab4", sub: "commission.tab4.sub" },
  ];

  const ticketFields: { field: keyof Selections; idx: number; labelKey: string }[] = [
    { field: "garment", idx: 0, labelKey: "commission.ticket.silhouette" },
    { field: "cloth", idx: 1, labelKey: "commission.ticket.cloth" },
    { field: "arena", idx: 2, labelKey: "commission.ticket.arena" },
    { field: "city", idx: 3, labelKey: "commission.ticket.city" },
  ];

  return (
    <section id="commission" className="py-20 bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-huntsman-stone mb-8">
          <div>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-1">{t("commission.eyebrow")}</span>
            <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">{t("commission.title")}</h2>
          </div>
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian tabular-nums">STEP {String(step).padStart(2, "0")} / 04</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 border border-huntsman-stone bg-huntsman-white mb-8">
          {tabKeys.map((tab, i) => (
            <button key={i} onClick={() => setStep(i + 1)} className={`p-4 text-left border-b md:border-b-0 ${i < 3 ? "md:border-r" : ""} border-huntsman-stone transition-colors ${step === i + 1 ? "bg-huntsman-obsidian text-white" : "bg-huntsman-white text-huntsman-slate hover:text-huntsman-obsidian"}`}>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block">{tab.num} &middot; {t(tab.label)}</span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px]">{t(tab.sub)}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-8 bg-huntsman-white border border-huntsman-stone p-8">
            <div className="w-full h-0.5 bg-huntsman-stone mb-8"><div className="h-0.5 bg-huntsman-oxblood transition-all duration-500" style={{ width: `${(step / 4) * 100}%` }} /></div>

            {/* Step 1 */}
            {step === 1 && (
              <div className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t("commission.step1.title")}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {garmentValues.map((val, i) => (
                    <button key={val} onClick={() => pick("garment", val)} className={`text-left p-6 flex flex-col gap-1 transition-all ${selections.garment === val ? "border-2 border-huntsman-obsidian bg-huntsman-ivory" : "border border-huntsman-stone hover:border-huntsman-obsidian"}`}>
                      <div className="flex items-center justify-between">
                        <span className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase ${selections.garment === val ? "text-huntsman-oxblood" : "text-huntsman-slate"}`}>{t(`commission.garment.${i}.label`)}</span>
                        <span className={`material-symbols-outlined text-base ${selections.garment === val ? "text-huntsman-obsidian" : "text-huntsman-slate"}`}>{garmentIcons[i]}</span>
                      </div>
                      <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">{t(`commission.garment.${i}.title`)}</span>
                      <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t(`commission.garment.${i}.desc`)}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end pt-4">
                  <button onClick={() => setStep(2)} className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.cloth")}</span>
                    <span className="material-symbols-outlined text-base">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t("commission.step2.title")}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {clothValues.map((val, i) => (
                    <button key={val} onClick={() => pick("cloth", val)} className={`text-left p-6 flex flex-col gap-1 transition-all ${selections.cloth === val ? "border-2 border-huntsman-obsidian bg-huntsman-ivory" : "border border-huntsman-stone hover:border-huntsman-obsidian"}`}>
                      <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{t(`commission.cloth.${i}.label`)}</span>
                      <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">{t(`commission.cloth.${i}.title`)}</span>
                      <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t(`commission.cloth.${i}.desc`)}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button onClick={() => setStep(1)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button onClick={() => setStep(3)} className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.arena")}</span><span className="material-symbols-outlined text-base">east</span></button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t("commission.step3.title")}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[0, 1, 2, 3].map((i) => {
                      const val = t(`commission.arena.${i}`);
                      return (
                        <button key={i} onClick={() => pick("arena", val)} className={`text-left p-4 transition-all ${selections.arena === val ? "border-2 border-huntsman-obsidian bg-huntsman-ivory" : "border border-huntsman-stone hover:border-huntsman-obsidian"}`}>
                          <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian block">{val}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("commission.step3.circuit")}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cityValues.map((val, i) => (
                      <button key={val} onClick={() => pick("city", val)} className={`text-left p-4 transition-all ${selections.city === val ? "border-2 border-huntsman-obsidian bg-huntsman-ivory" : "border border-huntsman-stone hover:border-huntsman-obsidian"}`}>
                        <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian block">{t(`commission.city.${i}.title`)}</span>
                        <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t(`commission.city.${i}.desc`)}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button onClick={() => setStep(2)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button onClick={() => setStep(4)} className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.dossier")}</span><span className="material-symbols-outlined text-base">east</span></button>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && !submitted && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t("commission.step4.title")}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("commission.form.name")}</span>
                    <input type="text" required placeholder="Alexander Vance" value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0" />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("commission.form.email")}</span>
                    <input type="email" required placeholder="a.vance@privateoffice.com" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0" />
                  </label>
                  <label className="flex flex-col gap-1 sm:col-span-2">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">{t("commission.form.phone")}</span>
                    <input type="tel" placeholder="+1 (212) 555-0148" value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0" />
                  </label>
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(3)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button type="submit" disabled={loading} className="px-8 py-4 bg-huntsman-oxblood text-white hover:bg-huntsman-obsidian inline-flex items-center gap-2 disabled:opacity-50">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{loading ? t("commission.form.sending") : t("commission.form.submit")}</span>
                    <span className="material-symbols-outlined text-base">check</span>
                  </button>
                </div>
              </form>
            )}

            {submitted && (
              <div className="p-8 border-2 border-huntsman-obsidian bg-huntsman-ivory flex flex-col gap-2">
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{t("commission.confirmed.label")}</span>
                <h3 className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">{t("commission.confirmed.title")}</h3>
                <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t("commission.confirmed.desc")}</p>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 bg-huntsman-white border border-huntsman-stone p-8 flex flex-col gap-6 sticky top-8">
            <div className="flex items-center justify-between pb-4 border-b border-huntsman-stone">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase">{t("commission.ticket")}</span>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{t("commission.ticket.code")}</span>
            </div>
            {ticketFields.map(({ field, idx, labelKey }) => (
              <div key={field}>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase block">{String(idx + 1).padStart(2, "0")} &middot; {t(labelKey)}</span>
                <span className={`font-display text-base leading-6 font-medium ${selections[field] ? "text-huntsman-obsidian" : "text-huntsman-slate"}`}>{selections[field] || t("commission.ticket.pending")}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-huntsman-stone flex flex-col gap-1">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase">{t("commission.ticket.craft")}</span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">{t("commission.ticket.craftDesc")}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

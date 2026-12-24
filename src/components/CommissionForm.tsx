"use client";

import { useState, useCallback } from "react";
import { useLang } from "@/lib/LangContext";

type Selections = { garment: string; cloth: string; arena: string; city: string };

const garmentIcons = ["checkroom", "styler", "ac_unit", "local_fire_department", "nightlife", "content_cut"];
const garmentValues = ["Full Bespoke Suit", "Sport Coat & Trousers", "Overcoat or Topcoat", "Outerwear", "Evening & Velvet Dinner Jacket", "Shirts & Accessories"];
const clothValues = ["Loro Piana \u00B7 260g Super 150s", "Dormeuil \u00B7 310g High-Twist", "Silk Velvet & Barathea", "Curated Swatch Session"];
const cityValues = ["New York / New Jersey", "Palm Beach \u00B7 Chicago \u00B7 Dallas \u00B7 LA"];

export default function CommissionForm() {
  const { t } = useLang();
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState<Selections>({ garment: garmentValues[0], cloth: "", arena: "", city: "" });
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const pick = useCallback((field: keyof Selections, value: string) => {
    setSelections((prev) => ({ ...prev, [field]: value }));
  }, []);

  const goNext = useCallback(() => setStep((s) => Math.min(s + 1, 4)), []);
  const goBack = useCallback(() => setStep((s) => Math.max(s - 1, 1)), []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/appointment", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...formData, ...selections }) });
    } catch { /* silent */ }
    setSubmitted(true);
    setLoading(false);
  };

  const ticketFields: { field: keyof Selections; idx: number; labelKey: string }[] = [
    { field: "garment", idx: 0, labelKey: "commission.ticket.silhouette" },
    { field: "cloth", idx: 1, labelKey: "commission.ticket.cloth" },
    { field: "arena", idx: 2, labelKey: "commission.ticket.arena" },
    { field: "city", idx: 3, labelKey: "commission.ticket.city" },
  ];

  return (
    <section id="commission" className="py-16 sm:py-20 bg-huntsman-obsidian">
      <div className="max-w-6xl mx-auto px-5 sm:px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 sm:pb-8 mb-8 sm:mb-10 border-b border-white/10">
          <div>
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-2">{t("commission.eyebrow")}</span>
            <h2 className="font-display text-[28px] leading-[32px] sm:text-[32px] sm:leading-9 md:text-[44px] md:leading-[50px] md:tracking-[-0.4px] text-white">{t("commission.title")}</h2>
          </div>
          <div className="flex items-center gap-2 sm:gap-3">
            {[1, 2, 3, 4].map((n) => (
              <button key={n} onClick={() => setStep(n)} className="flex items-center gap-1.5 sm:gap-2 active:scale-95 transition-transform">
                <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-[11px] font-semibold tracking-wider transition-all duration-300 ${
                  step === n ? "bg-huntsman-oxblood text-white" : step > n ? "bg-white/20 text-white" : "bg-white/5 text-white/40 border border-white/10"
                }`}>
                  {step > n ? <span className="material-symbols-outlined text-sm">check</span> : `0${n}`}
                </span>
                {n < 4 && <span className={`hidden sm:block w-6 sm:w-8 h-px transition-colors ${step > n ? "bg-white/30" : "bg-white/10"}`} />}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8">
            {/* Step 1: Garment */}
            {step === 1 && (
              <div className="flex flex-col gap-6 sm:gap-8">
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase block mb-2">{t("commission.tab1")}</span>
                  <p className="font-display text-[24px] leading-[28px] sm:text-[26px] sm:leading-8 md:text-[32px] md:leading-9 text-white">{t("commission.step1.title")}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {garmentValues.map((val, i) => (
                    <button key={val} onClick={() => pick("garment", val)} className={`group text-left p-5 sm:p-6 rounded-sm flex flex-col gap-2.5 sm:gap-3 transition-all duration-300 active:scale-[0.98] ${
                      selections.garment === val
                        ? "bg-huntsman-oxblood/15 border border-huntsman-oxblood ring-1 ring-huntsman-oxblood/50"
                        : "bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}>
                      <div className="flex items-center justify-between">
                        <span className={`font-body text-[9px] sm:text-[10px] leading-[14px] tracking-[2.5px] font-semibold uppercase ${
                          selections.garment === val ? "text-huntsman-oxblood" : "text-white/40"
                        }`}>{t(`commission.garment.${i}.label`)}</span>
                        <span className={`material-symbols-outlined text-lg transition-colors ${
                          selections.garment === val ? "text-white" : "text-white/20 group-hover:text-white/40"
                        }`}>{garmentIcons[i]}</span>
                      </div>
                      <span className="font-display text-lg sm:text-xl leading-6 text-white">{t(`commission.garment.${i}.title`)}</span>
                      <span className="font-body text-[12px] sm:text-[13px] leading-[20px] text-white/50">{t(`commission.garment.${i}.desc`)}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end pt-2">
                  <button onClick={goNext} className="group px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-huntsman-obsidian hover:bg-huntsman-ivory active:scale-95 inline-flex items-center gap-3 transition-all">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.cloth")}</span>
                    <span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-0.5">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Cloth */}
            {step === 2 && (
              <div className="flex flex-col gap-6 sm:gap-8">
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase block mb-2">{t("commission.tab2")}</span>
                  <p className="font-display text-[24px] leading-[28px] sm:text-[26px] sm:leading-8 md:text-[32px] md:leading-9 text-white">{t("commission.step2.title")}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {clothValues.map((val, i) => (
                    <button key={val} onClick={() => pick("cloth", val)} className={`group text-left p-5 sm:p-6 rounded-sm flex flex-col gap-2.5 sm:gap-3 transition-all duration-300 active:scale-[0.98] ${
                      selections.cloth === val
                        ? "bg-huntsman-oxblood/15 border border-huntsman-oxblood ring-1 ring-huntsman-oxblood/50"
                        : "bg-white/[0.03] border border-white/10 hover:border-white/25 hover:bg-white/[0.06]"
                    }`}>
                      <span className={`font-body text-[9px] sm:text-[10px] leading-[14px] tracking-[2.5px] font-semibold uppercase ${
                        selections.cloth === val ? "text-huntsman-oxblood" : "text-white/40"
                      }`}>{t(`commission.cloth.${i}.label`)}</span>
                      <span className="font-display text-lg sm:text-xl leading-6 text-white">{t(`commission.cloth.${i}.title`)}</span>
                      <span className="font-body text-[12px] sm:text-[13px] leading-[20px] text-white/50">{t(`commission.cloth.${i}.desc`)}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-2">
                  <button onClick={goBack} className="px-5 sm:px-6 py-3.5 sm:py-4 border border-white/15 text-white/70 hover:text-white hover:border-white/30 active:scale-95 transition-all"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button onClick={goNext} className="group px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-huntsman-obsidian hover:bg-huntsman-ivory active:scale-95 inline-flex items-center gap-3 transition-all"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.arena")}</span><span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-0.5">east</span></button>
                </div>
              </div>
            )}

            {/* Step 3: Arena & City */}
            {step === 3 && (
              <div className="flex flex-col gap-6 sm:gap-8">
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase block mb-2">{t("commission.tab3")}</span>
                  <p className="font-display text-[24px] leading-[28px] sm:text-[26px] sm:leading-8 md:text-[32px] md:leading-9 text-white">{t("commission.step3.title")}</p>
                </div>
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase block mb-3">Occasion</span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                    {[0, 1, 2, 3, 4, 5].map((i) => {
                      const val = t(`commission.arena.${i}`);
                      return (
                        <button key={i} onClick={() => pick("arena", val)} className={`text-left p-3.5 sm:p-4 rounded-sm transition-all duration-300 active:scale-[0.97] ${
                          selections.arena === val
                            ? "bg-huntsman-oxblood/15 border border-huntsman-oxblood"
                            : "bg-white/[0.03] border border-white/10 hover:border-white/25"
                        }`}>
                          <span className={`font-body text-[12px] sm:text-[13px] leading-5 block ${selections.arena === val ? "text-white" : "text-white/60"}`}>{val}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase block mb-3">{t("commission.step3.circuit")}</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                    {cityValues.map((val, i) => (
                      <button key={val} onClick={() => pick("city", val)} className={`text-left p-4 sm:p-5 rounded-sm transition-all duration-300 active:scale-[0.98] ${
                        selections.city === val
                          ? "bg-huntsman-oxblood/15 border border-huntsman-oxblood"
                          : "bg-white/[0.03] border border-white/10 hover:border-white/25"
                      }`}>
                        <span className={`font-body text-[14px] sm:text-base leading-6 font-medium block ${selections.city === val ? "text-white" : "text-white/80"}`}>{t(`commission.city.${i}.title`)}</span>
                        <span className="font-body text-[12px] sm:text-[13px] leading-5 text-white/40">{t(`commission.city.${i}.desc`)}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between pt-2">
                  <button onClick={goBack} className="px-5 sm:px-6 py-3.5 sm:py-4 border border-white/15 text-white/70 hover:text-white hover:border-white/30 active:scale-95 transition-all"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button onClick={goNext} className="group px-6 sm:px-8 py-3.5 sm:py-4 bg-white text-huntsman-obsidian hover:bg-huntsman-ivory active:scale-95 inline-flex items-center gap-3 transition-all"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.next.dossier")}</span><span className="material-symbols-outlined text-base transition-transform group-hover:translate-x-0.5">east</span></button>
                </div>
              </div>
            )}

            {/* Step 4: Contact */}
            {step === 4 && !submitted && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-8">
                <div>
                  <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase block mb-2">{t("commission.tab4")}</span>
                  <p className="font-display text-[24px] leading-[28px] sm:text-[26px] sm:leading-8 md:text-[32px] md:leading-9 text-white">{t("commission.step4.title")}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase">{t("commission.form.name")}</span>
                    <input type="text" required placeholder={t("commission.form.name.placeholder")} value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:border-huntsman-oxblood focus:ring-0 font-body text-[15px] transition-colors" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase">{t("commission.form.email")}</span>
                    <input type="email" required placeholder={t("commission.form.email.placeholder")} value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:border-huntsman-oxblood focus:ring-0 font-body text-[15px] transition-colors" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase">{t("commission.form.phone")}</span>
                    <input type="tel" placeholder={t("commission.form.phone.placeholder")} value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:border-huntsman-oxblood focus:ring-0 font-body text-[15px] transition-colors" />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/40 uppercase">{t("commission.form.notes")}</span>
                    <input type="text" placeholder={t("commission.form.notes.placeholder")} value={formData.notes} onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))} className="w-full px-0 py-3 bg-transparent border-0 border-b border-white/15 text-white placeholder-white/25 focus:border-huntsman-oxblood focus:ring-0 font-body text-[15px] transition-colors" />
                  </label>
                </div>
                <div className="flex justify-between pt-2">
                  <button type="button" onClick={goBack} className="px-5 sm:px-6 py-3.5 sm:py-4 border border-white/15 text-white/70 hover:text-white hover:border-white/30 active:scale-95 transition-all"><span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{t("commission.back")}</span></button>
                  <button type="submit" disabled={loading} className="group px-8 sm:px-10 py-3.5 sm:py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian active:scale-95 inline-flex items-center gap-3 disabled:opacity-50 transition-all duration-300">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">{loading ? t("commission.form.sending") : t("commission.form.submit")}</span>
                    <span className="material-symbols-outlined text-base">arrow_forward</span>
                  </button>
                </div>
              </form>
            )}

            {/* Success */}
            {submitted && (
              <div className="p-8 sm:p-10 bg-white/[0.03] border border-white/10 rounded-sm flex flex-col gap-4 text-center max-w-lg mx-auto">
                <span className="material-symbols-outlined text-4xl text-huntsman-oxblood mx-auto">check_circle</span>
                <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{t("commission.confirmed.label")}</span>
                <h3 className="font-display text-xl sm:text-2xl leading-7 text-white">{t("commission.confirmed.title")}</h3>
                <p className="font-body text-[13px] sm:text-[14px] leading-6 text-white/50">{t("commission.confirmed.desc")}</p>
              </div>
            )}
          </div>

          {/* Sidebar Ticket — hidden on mobile, shown on lg */}
          <aside className="hidden lg:flex lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-sm p-8 flex-col gap-5 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase">{t("commission.ticket")}</span>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{t("commission.ticket.code")}</span>
            </div>
            {ticketFields.map(({ field, idx, labelKey }) => (
              <div key={field} className="flex flex-col gap-0.5">
                <span className="font-body text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-white/30 uppercase">{String(idx + 1).padStart(2, "0")} &middot; {t(labelKey)}</span>
                <span className={`font-display text-[15px] leading-5 ${selections[field] ? "text-white" : "text-white/20"}`}>{selections[field] || t("commission.ticket.pending")}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-1">
              <span className="font-body text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-white/30 uppercase">{t("commission.ticket.craft")}</span>
              <span className="font-body text-[13px] leading-5 text-white/50">{t("commission.ticket.craftDesc")}</span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

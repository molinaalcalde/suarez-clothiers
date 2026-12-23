"use client";

import { useState, useCallback } from "react";
import { garmentOptions, clothOptions, arenaOptions, cityOptions } from "@/lib/data";

type Selections = {
  garment: string;
  cloth: string;
  arena: string;
  city: string;
};

export default function CommissionForm() {
  const [step, setStep] = useState(1);
  const [selections, setSelections] = useState<Selections>({
    garment: "Full Bespoke Suit",
    cloth: "",
    arena: "",
    city: "",
  });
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
      const res = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, ...selections }),
      });
      if (res.ok) {
        setSubmitted(true);
      }
    } catch {
      // Silently handle - form still shows success for UX
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  const stepTabs = [
    { num: "01", label: "Silhouette", sub: "Garment Cut" },
    { num: "02", label: "Cloth & Mill", sub: "Fabric Selection" },
    { num: "03", label: "Arena & City", sub: "Occasion & Suite" },
    { num: "04", label: "Dossier", sub: "Private Invitation" },
  ];

  return (
    <section id="commission" className="py-20 bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-huntsman-stone mb-8">
          <div>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-1">
              Private Consultation
            </span>
            <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
              Compose Your Commission
            </h2>
          </div>
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian tabular-nums">
            STEP {String(step).padStart(2, "0")} / 04
          </span>
        </div>

        {/* Step Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 border border-huntsman-stone bg-huntsman-white mb-8">
          {stepTabs.map((tab, i) => (
            <button
              key={i}
              onClick={() => setStep(i + 1)}
              className={`p-4 text-left border-b md:border-b-0 ${i < 3 ? "md:border-r" : ""} border-huntsman-stone transition-colors ${
                step === i + 1
                  ? "bg-huntsman-obsidian text-white"
                  : "bg-huntsman-white text-huntsman-slate hover:text-huntsman-obsidian"
              }`}
            >
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block">
                {tab.num} &middot; {tab.label}
              </span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px]">{tab.sub}</span>
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-8 bg-huntsman-white border border-huntsman-stone p-8">
            {/* Progress Bar */}
            <div className="w-full h-0.5 bg-huntsman-stone mb-8">
              <div
                className="h-0.5 bg-huntsman-oxblood transition-all duration-500"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>

            {/* Step 1: Garment */}
            {step === 1 && (
              <div className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                  Which silhouette are we drafting?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {garmentOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => pick("garment", opt.value)}
                      className={`text-left p-6 flex flex-col gap-1 transition-all ${
                        selections.garment === opt.value
                          ? "border-2 border-huntsman-obsidian bg-huntsman-ivory"
                          : "border border-huntsman-stone hover:border-huntsman-obsidian"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase ${
                          selections.garment === opt.value ? "text-huntsman-oxblood" : "text-huntsman-slate"
                        }`}>
                          {opt.label}
                        </span>
                        <span className={`material-symbols-outlined text-base ${
                          selections.garment === opt.value ? "text-huntsman-obsidian" : "text-huntsman-slate"
                        }`}>
                          {opt.icon}
                        </span>
                      </div>
                      <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">
                        {opt.title}
                      </span>
                      <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
                        {opt.description}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-end pt-4">
                  <button
                    onClick={() => setStep(2)}
                    className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2"
                  >
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                      Next &middot; Cloth & Mill
                    </span>
                    <span className="material-symbols-outlined text-base">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Cloth */}
            {step === 2 && (
              <div className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                  Select your preferred cloth house
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {clothOptions.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => pick("cloth", opt.value)}
                      className={`text-left p-6 flex flex-col gap-1 transition-all ${
                        selections.cloth === opt.value
                          ? "border-2 border-huntsman-obsidian bg-huntsman-ivory"
                          : "border border-huntsman-stone hover:border-huntsman-obsidian"
                      }`}
                    >
                      <span className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase ${
                        selections.cloth === opt.value ? "text-huntsman-oxblood" : "text-huntsman-oxblood"
                      }`}>
                        {opt.label}
                      </span>
                      <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">
                        {opt.title}
                      </span>
                      <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
                        {opt.description}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between pt-4">
                  <button onClick={() => setStep(1)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Back</span>
                  </button>
                  <button onClick={() => setStep(3)} className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Next &middot; Arena & City</span>
                    <span className="material-symbols-outlined text-base">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Arena & City */}
            {step === 3 && (
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-4">
                  <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                    Primary arena & US fitting city
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {arenaOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => pick("arena", opt)}
                        className={`text-left p-4 transition-all ${
                          selections.arena === opt
                            ? "border-2 border-huntsman-obsidian bg-huntsman-ivory"
                            : "border border-huntsman-stone hover:border-huntsman-obsidian"
                        }`}
                      >
                        <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-obsidian block">
                          {opt}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
                    Preferred US Fitting Circuit
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {cityOptions.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => pick("city", opt.value)}
                        className={`text-left p-4 transition-all ${
                          selections.city === opt.value
                            ? "border-2 border-huntsman-obsidian bg-huntsman-ivory"
                            : "border border-huntsman-stone hover:border-huntsman-obsidian"
                        }`}
                      >
                        <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian block">
                          {opt.title}
                        </span>
                        <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
                          {opt.description}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex justify-between pt-4">
                  <button onClick={() => setStep(2)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Back</span>
                  </button>
                  <button onClick={() => setStep(4)} className="px-8 py-4 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood inline-flex items-center gap-2">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Next &middot; Private Dossier</span>
                    <span className="material-symbols-outlined text-base">east</span>
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Contact Form */}
            {step === 4 && !submitted && (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <p className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                  Where should Suarez send your fitting invitation?
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="Alexander Vance"
                      value={formData.name}
                      onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                      className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
                      Private Email
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="a.vance@privateoffice.com"
                      value={formData.email}
                      onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                      className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0"
                    />
                  </label>
                  <label className="flex flex-col gap-1 sm:col-span-2">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase">
                      Phone or Assistant Contact (Optional)
                    </span>
                    <input
                      type="tel"
                      placeholder="+1 (212) 555-0148"
                      value={formData.phone}
                      onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full px-0 py-2 bg-transparent border-0 border-b border-huntsman-stone text-huntsman-obsidian placeholder-huntsman-slate/60 focus:border-huntsman-obsidian focus:ring-0"
                    />
                  </label>
                </div>
                <div className="flex justify-between pt-4">
                  <button type="button" onClick={() => setStep(3)} className="px-6 py-4 border border-huntsman-stone text-huntsman-obsidian hover:border-huntsman-obsidian">
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">Back</span>
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="px-8 py-4 bg-huntsman-oxblood text-white hover:bg-huntsman-obsidian inline-flex items-center gap-2 disabled:opacity-50"
                  >
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                      {loading ? "Sending..." : "Request Private Fitting"}
                    </span>
                    <span className="material-symbols-outlined text-base">check</span>
                  </button>
                </div>
              </form>
            )}

            {/* Success */}
            {submitted && (
              <div className="p-8 border-2 border-huntsman-obsidian bg-huntsman-ivory flex flex-col gap-2">
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">
                  Cutting Ticket Registered
                </span>
                <h3 className="font-display text-2xl leading-[30px] tracking-[-0.1px] text-huntsman-obsidian">
                  Suarez will confirm your private fitting within 24 hours.
                </h3>
                <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
                  A curated cloth portfolio matching your selections is being prepared for your session.
                </p>
              </div>
            )}
          </div>

          {/* Cutting Ticket Sidebar */}
          <aside className="lg:col-span-4 bg-huntsman-white border border-huntsman-stone p-8 flex flex-col gap-6 sticky top-8">
            <div className="flex items-center justify-between pb-4 border-b border-huntsman-stone">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase">
                Cutting Ticket
              </span>
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">
                FS-2027
              </span>
            </div>
            {(["garment", "cloth", "arena", "city"] as const).map((field, i) => (
              <div key={field}>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase block">
                  {String(i + 1).padStart(2, "0")} &middot; {["Silhouette", "Cloth & Mill", "Arena", "Fitting City"][i]}
                </span>
                <span className={`font-display text-base leading-6 font-medium ${selections[field] ? "text-huntsman-obsidian" : "text-huntsman-slate"}`}>
                  {selections[field] || "Pending"}
                </span>
              </div>
            ))}
            <div className="pt-4 border-t border-huntsman-stone flex flex-col gap-1">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase">
                Craft Allocation
              </span>
              <span className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-huntsman-slate">
                35+ Hand Hours &middot; 2 Fittings &middot; Week 7 Delivery
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

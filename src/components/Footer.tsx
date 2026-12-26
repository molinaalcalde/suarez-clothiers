"use client";

import { useState } from "react";
import Image from "next/image";
import { LOGO_URL } from "@/lib/data";
import { useLang } from "@/lib/LangContext";

export default function Footer() {
  const { t } = useLang();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(false);

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(false);
    try {
      const res = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      if (!res.ok) throw new Error("Newsletter signup failed");
      setSubscribed(true);
      setEmail("");
    } catch {
      setError(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-huntsman-obsidian text-white pt-16 sm:pt-20 pb-10 sm:pb-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 sm:gap-12 pb-10 sm:pb-12 border-b border-white/15">
          <div className="sm:col-span-2 md:col-span-4 flex flex-col gap-4">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase">{t("footer.discover")}</span>
            <p className="font-body text-[13px] leading-[21px] tracking-[0.1px] text-white/75 max-w-sm">{t("footer.discoverDesc")}</p>
            {!subscribed ? (
              <>
                <form onSubmit={handleNewsletter} className="flex items-stretch max-w-sm">
                  <input type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" className="flex-1 bg-white text-huntsman-obsidian px-4 py-3 text-[13px] border-0 focus:ring-0 min-w-0" disabled={submitting} />
                  <button type="submit" disabled={submitting} className="px-5 sm:px-6 py-3 border border-white text-white font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase hover:bg-white hover:text-huntsman-obsidian active:scale-95 transition-all shrink-0 disabled:opacity-50 disabled:cursor-not-allowed">{submitting ? t("footer.sending") : t("footer.signup")}</button>
                </form>
                {error && <p className="font-body text-[13px] text-red-400 mt-2">{t("footer.error")}</p>}
              </>
            ) : (
              <p className="font-body text-[13px] text-huntsman-gold">{t("footer.subscribed")}</p>
            )}
            <div className="flex items-center gap-6 pt-1">
              <a href="https://www.instagram.com/suarezclothiers/" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white active:text-huntsman-gold inline-flex items-center gap-1">
                <span className="material-symbols-outlined text-base">photo_camera</span>
                <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">@suarezclothiers</span>
              </a>
            </div>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">{t("footer.about")}</span>
            <a href="/collections" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.about.arenas")}</a>
            <a href="/the-craft" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.about.bespoke")}</a>
            <a href="/#perspectives" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.about.patrons")}</a>
            <a href="/#commission" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.about.ticket")}</a>
          </div>
          <div className="md:col-span-3 flex flex-col gap-1">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">{t("footer.help")}</span>
            <a href="mailto:concierge@suarezclothiers.com" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold break-all sm:break-normal">concierge@suarezclothiers.com</a>
            <a href="tel:+12125550194" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">+1 (212) 555-0194</a>
            <a href="/#commission" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.help.appointment")}</a>
            <a href="/#faq" className="font-body text-[13px] leading-[28px] sm:leading-[21px] text-white/75 hover:text-white active:text-huntsman-gold">{t("footer.help.faqs")}</a>
          </div>
          <div className="md:col-span-2 flex flex-col gap-1">
            <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white uppercase mb-2">{t("footer.locations")}</span>
            <span className="font-body text-[13px] leading-[21px] text-white/90 uppercase">{t("footer.locations.ny")}</span>
            <span className="font-body text-[13px] leading-[21px] text-white/70">{t("footer.locations.nyDesc")}</span>
            <span className="font-body text-[13px] leading-[21px] text-white/90 uppercase mt-2">{t("footer.locations.trunk")}</span>
            <span className="font-body text-[13px] leading-[21px] text-white/70">{t("footer.locations.trunkDesc")}</span>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase">{t("footer.copyright")}</span>
          <Image src={LOGO_URL} alt="Suarez e Hijos — Bespoke Tailors Crest" width={40} height={40} className="h-10 w-auto object-contain rounded-sm" />
        </div>
      </div>
    </footer>
  );
}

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
              <a href="https://www.instagram.com/suarezclothiers/" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white active:text-huntsman-gold inline-flex items-center" aria-label="Suarez e Hijos on Instagram">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.054 1.97.24 2.43.403a4.088 4.088 0 0 1 1.523.99 4.088 4.088 0 0 1 .99 1.524c.163.46.349 1.26.403 2.43.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.403 2.43a4.088 4.088 0 0 1-.99 1.523 4.088 4.088 0 0 1-1.524.99c-.46.163-1.26.349-2.43.403-1.265.058-1.645.07-4.849.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.43-.403a4.088 4.088 0 0 1-1.523-.99 4.088 4.088 0 0 1-.99-1.524c-.163-.46-.349-1.26-.403-2.43C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.054-1.17.24-1.97.403-2.43a4.088 4.088 0 0 1 .99-1.523A4.088 4.088 0 0 1 5.15 2.636c.46-.163 1.26-.349 2.43-.403C8.845 2.175 9.225 2.163 12 2.163ZM12 0C8.741 0 8.333.014 7.053.072 5.775.13 4.902.333 4.14.63a5.876 5.876 0 0 0-2.126 1.384A5.876 5.876 0 0 0 .63 4.14C.333 4.902.13 5.775.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.058 1.278.261 2.15.558 2.913a5.876 5.876 0 0 0 1.384 2.126A5.876 5.876 0 0 0 4.14 23.37c.763.297 1.636.5 2.913.558C8.333 23.986 8.741 24 12 24s3.667-.014 4.947-.072c1.278-.058 2.15-.261 2.913-.558a5.876 5.876 0 0 0 2.126-1.384 5.876 5.876 0 0 0 1.384-2.126c.297-.763.5-1.636.558-2.913.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.058-1.278-.261-2.15-.558-2.913a5.876 5.876 0 0 0-1.384-2.126A5.876 5.876 0 0 0 19.86.63C19.098.333 18.225.13 16.947.072 15.667.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/></svg>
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

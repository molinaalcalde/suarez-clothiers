"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { LOGO_URL } from "@/lib/data";
import { useLang } from "@/lib/LangContext";

export default function Header() {
  const { lang, setLang, t } = useLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const anchor = (hash: string) => (isHome ? hash : `/${hash}`);
  const navItems = [
    { id: "wardrobe", key: "nav.collections", href: anchor("#wardrobe") },
    { id: "craft", key: "nav.craft", href: anchor("#craft") },
    { id: "about", key: "nav.about", href: anchor("#about") },
    { id: "locations", key: "nav.locations", href: anchor("#locations") },
    { id: "journal", key: "nav.journal", href: "/journal" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-huntsman-obsidian/95 backdrop-blur-md shadow-lg shadow-black/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
        {/* Left: Desktop nav */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/80 uppercase hover:text-white transition-colors"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        {/* Left: Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex items-center justify-center w-11 h-11 -ml-1 active:scale-95 transition-transform"
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-white text-2xl">
            {mobileOpen ? "close" : "menu"}
          </span>
        </button>

        {/* Center: Logo */}
        <a
          href="/"
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
        >
          <Image
            src={LOGO_URL}
            alt="Suarez e Hijos — Bespoke Tailors Crest"
            width={44}
            height={44}
            className="h-10 md:h-12 w-auto object-contain rounded-sm"
            priority
          />
        </a>

        {/* Right: Lang + CTA */}
        <div className="flex items-center gap-3 md:gap-6">
          <div className="flex items-center gap-1 font-body text-[11px] leading-[14px] tracking-[1.6px] font-medium">
            <button
              onClick={() => setLang("en")}
              className={`px-1 py-1 ${lang === "en" ? "text-white border-b border-white pb-0.5" : "text-white/60 hover:text-white pb-0.5"}`}
            >
              EN
            </button>
            <span className="text-white/40">/</span>
            <button
              onClick={() => setLang("es")}
              className={`px-1 py-1 ${lang === "es" ? "text-white border-b border-white pb-0.5" : "text-white/60 hover:text-white pb-0.5"}`}
            >
              ES
            </button>
          </div>
          <a
            href={anchor("#commission")}
            className="hidden sm:inline-flex items-center gap-2 text-white border border-white/50 px-5 py-2.5 hover:bg-white hover:text-huntsman-obsidian transition-all duration-300 active:scale-95"
          >
            <span className="font-body text-[10px] leading-[14px] tracking-[2px] font-semibold uppercase">
              {t("nav.appointment")}
            </span>
          </a>
        </div>
      </div>

      {/* Mobile fullscreen menu */}
      <div
        className={`lg:hidden fixed inset-0 top-16 bg-huntsman-obsidian z-40 transition-all duration-400 ${
          mobileOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-2 -mt-16 px-8">
          {[...navItems, { id: "commission", key: "nav.appointment", href: anchor("#commission") }].map((item, i) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`font-display text-[28px] leading-[52px] text-white/90 hover:text-white active:text-huntsman-gold transition-colors w-full text-center py-1 ${
                item.id === "commission" ? "mt-6 text-huntsman-oxblood hover:text-white border-t border-white/10 pt-6" : ""
              }`}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {t(item.key)}
            </a>
          ))}
          <div className="flex items-center gap-4 mt-8">
            <button
              onClick={() => setLang("en")}
              className={`font-body text-sm tracking-widest uppercase px-3 py-2 ${lang === "en" ? "text-white border-b border-white" : "text-white/50"}`}
            >
              English
            </button>
            <span className="text-white/30">|</span>
            <button
              onClick={() => setLang("es")}
              className={`font-body text-sm tracking-widest uppercase px-3 py-2 ${lang === "es" ? "text-white border-b border-white" : "text-white/50"}`}
            >
              Espa&ntilde;ol
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}

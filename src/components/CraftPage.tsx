"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { CRAFT_IMG } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import { craftData, craftDataEs } from "@/data/craftSections";
import { renderMarkdown } from "@/lib/markdown";
import { useScrollReveal } from "@/lib/useScrollReveal";
import Header from "./Header";
import CommissionForm from "./CommissionForm";
import Footer from "./Footer";

function InlineCTA({ lang, variant = "light", index = 0 }: { lang: string; variant?: "light" | "dark"; index?: number }) {
  const isDark = variant === "dark";
  const copy = index === 0
    ? {
        en: { heading: "See This Construction on Your Cloth", sub: "Felix Suarez walks you through every detail — in person, at a location you choose." },
        es: { heading: "Vea Esta Construcción en Su Tela", sub: "Felix Suarez le explica cada detalle — en persona, en el lugar que usted elija." },
      }
    : {
        en: { heading: "Your Pattern Starts With a Conversation", sub: "28 measurements. One private appointment. The foundation of every garment we build for you." },
        es: { heading: "Su Patrón Comienza Con una Conversación", sub: "28 medidas. Una cita privada. La base de cada prenda que construimos para usted." },
      };
  const c = lang === "es" ? copy.es : copy.en;
  return (
    <div className={`py-12 md:py-16 ${isDark ? "bg-huntsman-obsidian" : "bg-huntsman-ivory border-t border-b border-huntsman-stone"}`} data-reveal="fade">
      <div className="max-w-3xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div>
          <h3 className={`font-display text-[22px] leading-7 md:text-[26px] md:leading-8 ${isDark ? "text-white" : "text-huntsman-obsidian"}`}>
            {c.heading}
          </h3>
          <p className={`font-body text-[14px] leading-6 mt-1 ${isDark ? "text-white/50" : "text-huntsman-slate"}`}>
            {c.sub}
          </p>
        </div>
        <Link href="/#commission" className={`inline-flex items-center gap-2 px-8 py-4 shrink-0 transition-all duration-300 ${isDark ? "bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian" : "bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood"}`}>
          <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
            {lang === "es" ? "Reservar Cita Privada" : "Book a Private Fitting"}
          </span>
          <span className="material-symbols-outlined text-sm">east</span>
        </Link>
      </div>
    </div>
  );
}

export default function CraftPage() {
  const { lang } = useLang();
  const data = lang === "es" ? craftDataEs : craftData;
  const revealRef = useScrollReveal();
  const [progress, setProgress] = useState(0);

  const sectionHtmls = useMemo(
    () => data.sections.map((s) => renderMarkdown(s.content)),
    [data.sections]
  );

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // JSON-LD schemas
  const founderPerson = {
    "@type": "Person",
    name: "Felix Suarez",
    jobTitle: "Master Cutter & Founder",
    worksFor: {
      "@type": "LocalBusiness",
      name: "Suarez e Hijos",
      address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
      areaServed: ["New Jersey", "New York", "Palm Beach", "Chicago", "Dallas", "Beverly Hills"],
    },
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.metaTitle,
    description: data.metaDescription,
    author: founderPerson,
    provider: {
      "@type": "LocalBusiness",
      name: "Suarez e Hijos",
      founder: founderPerson,
      address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
      areaServed: ["New Jersey", "New York", "Palm Beach", "Chicago", "Dallas", "Beverly Hills"],
    },
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: lang === "es" ? "Cómo se construye un traje a medida" : "How a bespoke suit is built",
    step: [
      { "@type": "HowToStep", name: lang === "es" ? "Consulta y Medición" : "Consultation & Measurement", text: lang === "es" ? "28 medidas posturales, selección de tela, patrón trazado a mano." : "28 posture measurements, cloth selection, pattern drafted by hand." },
      { "@type": "HowToStep", name: lang === "es" ? "Prueba de Entretela Hilvanada" : "Basted Canvas Fitting", text: lang === "es" ? "Chaqueta en forma estructural, correcciones marcadas sobre la tela." : "Jacket in structural form, corrections marked directly on cloth." },
      { "@type": "HowToStep", name: lang === "es" ? "Prueba Final y Entrega" : "Final Fitting & Delivery", text: lang === "es" ? "Prenda completada, patrón archivado permanentemente." : "Completed garment, pattern archived permanently." },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div ref={revealRef}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div className="h-full bg-huntsman-oxblood transition-[width] duration-100" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-huntsman-obsidian">
        <Header />
      </div>

      {/* ═══════ HERO — Full-screen immersive ═══════ */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-end overflow-hidden bg-huntsman-obsidian">
        <Image src={CRAFT_IMG} alt="Master tailor hand-stitching bespoke lapel" fill className="object-cover parallax-zoom" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 pb-16 md:pb-24 pt-32 w-full">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-5" data-reveal data-reveal-delay="100">
            {lang === "es" ? "El Oficio" : "The Craft"}
          </span>
          <h1 className="font-display text-[40px] leading-[44px] md:text-[64px] md:leading-[68px] lg:text-[72px] lg:leading-[76px] md:tracking-[-1px] text-white max-w-3xl" data-reveal data-reveal-delay="200">
            {data.heroTitle}
          </h1>
          <p className="font-body text-[16px] leading-7 text-white/60 max-w-xl mt-6" data-reveal data-reveal-delay="400">
            {data.heroSubtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mt-8" data-reveal data-reveal-delay="500">
            <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                {lang === "es" ? "Reservar Consulta" : "Book a Consultation"}
              </span>
              <span className="material-symbols-outlined text-sm">east</span>
            </a>
            <a href="#full-canvas" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase hover:text-white transition-colors">
              {lang === "es" ? "Descubrir más" : "Discover more"} ↓
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 1: FULL-CANVAS — Split layout ═══════ */}
      <section id="full-canvas" className="py-20 md:py-32">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="relative" data-reveal="slide-left">
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image src={CRAFT_IMG} alt="Full-canvas bespoke construction detail" fill className="object-cover" sizes="50vw" />
              </div>
              <div className="absolute -bottom-6 -right-4 md:right-8 bg-huntsman-obsidian text-white p-5 md:p-6 max-w-[200px]">
                <span className="font-display text-[36px] leading-none text-huntsman-oxblood">100%</span>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block mt-1">Full-Canvas</span>
              </div>
            </div>
            <div data-reveal="slide-right" data-reveal-delay="200">
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
                {data.sections[0].eyebrow}
              </span>
              <h2 className="font-display text-[28px] leading-8 md:text-[40px] md:leading-[46px] text-huntsman-obsidian mb-6">
                {data.sections[0].title}
              </h2>
              <article dangerouslySetInnerHTML={{ __html: sectionHtmls[0] }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ INLINE CTA 1 ═══════ */}
      <InlineCTA lang={lang} variant="light" index={0} />

      {/* ═══════ FULL-BLEED IMAGE BREAK + QUOTE ═══════ */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image src={CRAFT_IMG} alt="Bespoke tailoring atelier" fill className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-4" data-reveal data-reveal-delay="100">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-white/60 uppercase block mb-3">
              {lang === "es" ? "Filosofía" : "Philosophy"}
            </span>
            <p className="font-display text-[28px] leading-8 md:text-[40px] md:leading-[46px] text-white max-w-2xl italic">
              {lang === "es"
                ? '"Sin atajos donde pertenecen las manos."'
                : '"No shortcuts where hands belong."'}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 2: 28 MEASUREMENTS — Reversed split ═══════ */}
      <section id="28-measurements" className="py-20 md:py-32 bg-huntsman-ivory">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div data-reveal="slide-left">
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
                {data.sections[1].eyebrow}
              </span>
              <h2 className="font-display text-[28px] leading-8 md:text-[40px] md:leading-[46px] text-huntsman-obsidian mb-6">
                {data.sections[1].title}
              </h2>
              <article dangerouslySetInnerHTML={{ __html: sectionHtmls[1] }} />
            </div>
            <div className="relative lg:sticky lg:top-24" data-reveal="slide-right" data-reveal-delay="200">
              <div className="aspect-[3/4] relative overflow-hidden">
                <Image src={CRAFT_IMG} alt="28 posture measurements being taken" fill className="object-cover object-top" sizes="50vw" />
              </div>
              <div className="absolute -bottom-6 -left-4 md:left-8 bg-huntsman-obsidian text-white p-5 md:p-6 max-w-[200px]">
                <span className="font-display text-[36px] leading-none text-huntsman-oxblood">28</span>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block mt-1">
                  {lang === "es" ? "Medidas Posturales" : "Posture Measurements"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ INLINE CTA 2 ═══════ */}
      <InlineCTA lang={lang} variant="dark" index={1} />

      {/* ═══════ VIDEO PLACEHOLDER ═══════ */}
      <section className="bg-huntsman-obsidian py-20 md:py-28" data-reveal="fade">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <div className="aspect-video relative overflow-hidden border border-white/10 group cursor-pointer">
            <Image src={CRAFT_IMG} alt="The craft process video" fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" sizes="100vw" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center group-hover:bg-huntsman-oxblood group-hover:border-huntsman-oxblood transition-all duration-300">
                <span className="material-symbols-outlined text-3xl text-white ml-1">play_arrow</span>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 text-left">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase">
                {lang === "es" ? "Próximamente" : "Coming Soon"}
              </span>
              <p className="font-body text-[14px] leading-5 text-white/40 mt-1">
                {lang === "es" ? "35 horas de construcción a mano" : "35 hours of hand construction"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 3: HAND TECHNIQUES — Split layout ═══════ */}
      <section id="hand-techniques" className="py-20 md:py-32">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div className="relative" data-reveal="slide-left">
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image src={CRAFT_IMG} alt="Hand pad stitching on bespoke lapel" fill className="object-cover" sizes="50vw" />
              </div>
              <div className="absolute -bottom-6 -right-4 md:right-8 bg-huntsman-obsidian text-white p-5 md:p-6 max-w-[200px]">
                <span className="font-display text-[36px] leading-none text-huntsman-oxblood">15</span>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block mt-1">
                  {lang === "es" ? "Min por ojal" : "Min per buttonhole"}
                </span>
              </div>
            </div>
            <div data-reveal="slide-right" data-reveal-delay="200">
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
                {data.sections[2].eyebrow}
              </span>
              <h2 className="font-display text-[28px] leading-8 md:text-[40px] md:leading-[46px] text-huntsman-obsidian mb-6">
                {data.sections[2].title}
              </h2>
              <article dangerouslySetInnerHTML={{ __html: sectionHtmls[2] }} />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FULL-BLEED IMAGE BREAK + PURITY STATEMENT ═══════ */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image src={CRAFT_IMG} alt="Suarez e Hijos atelier craftsmanship" fill className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-4 max-w-3xl" data-reveal data-reveal-delay="100">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-4">
              {lang === "es" ? "Declaración de Pureza" : "Purity Statement"}
            </span>
            <p className="font-display text-[24px] leading-8 md:text-[36px] md:leading-[42px] text-white italic">
              &ldquo;{data.purityStatement}&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ SECTION 4: FITTING JOURNEY — Visual timeline ═══════ */}
      <section id="fitting-journey" className="py-20 md:py-32">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="max-w-xl mb-16" data-reveal>
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
              {data.sections[3].eyebrow}
            </span>
            <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-huntsman-obsidian">
              {data.sections[3].title}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                week: lang === "es" ? "Semana 1" : "Week 1",
                title: lang === "es" ? "Consulta y Medición" : "Consultation & Measurement",
                desc: lang === "es"
                  ? "Nos reunimos en su oficina, hogar o club privado. Durante 60-90 minutos, tomamos 28 medidas posturales, discutimos sus objetivos de guardarropa y le presentamos telas curadas de los mejores molinos del mundo."
                  : "We meet at your office, home, or private club. Over 60-90 minutes, we take 28 posture measurements, discuss your wardrobe goals, and walk you through curated cloth books from the world's finest mills.",
              },
              {
                week: lang === "es" ? "Semana 4" : "Week 4",
                title: lang === "es" ? "Prueba de Entretela Hilvanada" : "Basted Canvas Fitting",
                desc: lang === "es"
                  ? "La chaqueta llega en su forma estructural — entretela hilvanada a la tela, costuras abiertas para ajustes. Evaluamos caída, equilibrio del hombro, entalle del pecho y marcamos correcciones directamente sobre la tela."
                  : "The jacket arrives in its structural form — canvas basted to cloth, seams left open for adjustment. We evaluate drape, shoulder balance, chest suppression, and mark corrections directly on the cloth.",
              },
              {
                week: lang === "es" ? "Semana 7" : "Week 7",
                title: lang === "es" ? "Prueba Final y Entrega" : "Final Fitting & Delivery",
                desc: lang === "es"
                  ? "La prenda completada — completamente entrelada, terminada a mano, planchada y lista. Verificamos cada detalle: rollo de solapa, ajuste del cuello, caída del pantalón. Su patrón se archiva permanentemente."
                  : "The completed garment — fully canvassed, hand-finished, pressed, and ready. We verify every detail: lapel roll, collar hug, trouser break. Your pattern is archived permanently under your name.",
              },
            ].map((step, i) => (
              <div key={i} className="relative" data-reveal data-reveal-delay={i * 200}>
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-14 h-14 rounded-full border-2 border-huntsman-oxblood text-huntsman-oxblood flex items-center justify-center font-display text-[24px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < 2 && <div className="hidden md:block flex-1 h-px bg-huntsman-stone" />}
                </div>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-2">{step.week}</span>
                <h3 className="font-display text-[22px] leading-7 text-huntsman-obsidian mb-3">{step.title}</h3>
                <p className="font-body text-[14px] leading-6 text-huntsman-slate">{step.desc}</p>
              </div>
            ))}
          </div>
          {/* CTA after timeline */}
          <div className="text-center mt-16" data-reveal>
            <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-huntsman-obsidian transition-all duration-300">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                {lang === "es" ? "Comenzar Su Viaje" : "Start Your Journey"}
              </span>
              <span className="material-symbols-outlined text-sm">east</span>
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ MILLS — Horizontal scroll cards ═══════ */}
      <section className="bg-huntsman-obsidian py-20 md:py-28 overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <div className="max-w-xl mb-10" data-reveal>
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
              {lang === "es" ? "Los Molinos" : "The Mills"}
            </span>
            <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-white">
              {lang === "es" ? "Telas del Mejor Origen" : "Cloth of the Finest Origin"}
            </h2>
          </div>
        </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 pb-4 snap-x snap-mandatory">
          {data.mills.map((mill, i) => (
            <div key={mill.name} className="min-w-[280px] md:min-w-[340px] snap-start bg-white/[0.04] border border-white/10 p-6 md:p-8 flex flex-col gap-3 shrink-0 hover:border-huntsman-oxblood/50 transition-colors duration-300" data-reveal data-reveal-delay={i * 80}>
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xl leading-6 text-white">{mill.name}</span>
              <span className="font-body text-[11px] leading-[14px] tracking-[1.5px] text-white/40 uppercase">{mill.origin}</span>
              <p className="font-body text-[13px] leading-5 text-white/50 mt-auto">{mill.specialty}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ═══════ COMMISSION FORM ═══════ */}
      <div id="commission">
        <CommissionForm />
      </div>

      {/* ═══════ FAQs ═══════ */}
      <section className="py-20 md:py-28 border-t border-huntsman-stone">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-huntsman-obsidian mb-10" data-reveal>
            {lang === "es" ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
          </h2>
          <div className="border-t border-huntsman-stone">
            {data.faqs.map((faq, i) => (
              <details key={i} className="group border-b border-huntsman-stone" data-reveal data-reveal-delay={i * 80}>
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4 py-6">
                  <span className="font-body text-[15px] leading-6 font-medium text-huntsman-obsidian">{faq.question}</span>
                  <span className="material-symbols-outlined text-lg text-huntsman-slate group-open:rotate-45 transition-transform duration-300 shrink-0">add</span>
                </summary>
                <p className="font-body text-[14px] leading-7 text-huntsman-slate pb-6 max-w-2xl">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ FINAL CTA ═══════ */}
      <section className="bg-huntsman-obsidian py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3" data-reveal>
            {lang === "es" ? "Su Comisión" : "Your Commission"}
          </span>
          <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-white mb-4" data-reveal data-reveal-delay="100">
            {lang === "es" ? "¿Listo para comenzar?" : "Ready to begin?"}
          </h2>
          <p className="font-body text-[15px] leading-7 text-white/50 mb-8 max-w-lg mx-auto" data-reveal data-reveal-delay="200">
            {lang === "es"
              ? "28 medidas posturales, telas de Loro Piana y Dormeuil, y un patrón archivado bajo su nombre."
              : "28 posture measurements, cloth from Loro Piana and Dormeuil, and a pattern archived under your name."}
          </p>
          <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300" data-reveal data-reveal-delay="300">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
              {lang === "es" ? "Reservar Consulta Gratuita" : "Book Free Consultation"}
            </span>
            <span className="material-symbols-outlined text-sm">east</span>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}

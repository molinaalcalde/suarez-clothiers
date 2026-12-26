"use client";

import { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { CRAFT_IMG } from "@/lib/data";
import { useLang } from "@/lib/LangContext";
import { craftData, craftDataEs } from "@/data/craftSections";
import { renderMarkdown } from "@/lib/markdown";
import Header from "./Header";
import Footer from "./Footer";

export default function CraftPage() {
  const { lang } = useLang();
  const data = lang === "es" ? craftDataEs : craftData;

  const sectionHtmls = useMemo(
    () => data.sections.map((s) => renderMarkdown(s.content)),
    [data.sections]
  );

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: data.metaTitle,
    description: data.metaDescription,
    provider: {
      "@type": "LocalBusiness",
      name: "Suarez e Hijos",
      address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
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
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <div className="bg-huntsman-obsidian">
        <Header />
      </div>

      {/* Hero */}
      <section className="relative min-h-[55vh] md:min-h-[65vh] flex items-end overflow-hidden bg-huntsman-obsidian">
        <Image src={CRAFT_IMG} alt="Master tailor hand-stitching bespoke lapel" fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 pb-14 pt-32 w-full">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-4">
            {lang === "es" ? "El Oficio" : "The Craft"}
          </span>
          <h1 className="font-display text-[32px] leading-9 md:text-[48px] md:leading-[54px] md:tracking-[-0.4px] text-white mb-4">
            {data.heroTitle}
          </h1>
          <p className="font-body text-[15px] leading-7 text-white/70 max-w-2xl">
            {data.heroSubtitle}
          </p>
        </div>
      </section>

      {/* Sections */}
      {data.sections.map((section, i) => (
        <section
          key={section.id}
          id={section.id}
          className={`py-12 md:py-16 ${i % 2 === 1 ? "bg-huntsman-ivory border-t border-b border-huntsman-stone" : ""}`}
        >
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
              {section.eyebrow}
            </span>
            <h2 className="font-display text-[28px] leading-8 md:text-[32px] md:leading-9 text-huntsman-obsidian mb-6">
              {section.title}
            </h2>
            <article dangerouslySetInnerHTML={{ __html: sectionHtmls[i] }} />
          </div>
        </section>
      ))}

      {/* Mills */}
      <section className="bg-huntsman-obsidian py-12 md:py-16">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
            {lang === "es" ? "Los Molinos" : "The Mills"}
          </span>
          <h2 className="font-display text-[28px] leading-8 md:text-[32px] md:leading-9 text-white mb-8">
            {lang === "es" ? "Telas del Mejor Origen" : "Cloth of the Finest Origin"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.mills.map((mill) => (
              <div key={mill.name} className="bg-white/[0.04] border border-white/10 p-6 flex flex-col gap-3">
                <span className="font-display text-lg leading-6 text-white">{mill.name}</span>
                <span className="font-body text-[11px] leading-[14px] tracking-[1.5px] text-huntsman-oxblood uppercase">{mill.origin}</span>
                <p className="font-body text-[13px] leading-5 text-white/50">{mill.specialty}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purity Statement */}
      <section className="border-t border-huntsman-stone py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-6">
            {lang === "es" ? "Declaración de Pureza" : "Purity Statement"}
          </span>
          <p className="font-display text-[22px] leading-8 md:text-[28px] md:leading-9 text-huntsman-obsidian italic">
            &ldquo;{data.purityStatement}&rdquo;
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section className="bg-huntsman-ivory border-t border-huntsman-stone py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8">
          <h2 className="font-display text-[28px] leading-8 text-huntsman-obsidian mb-8">
            {lang === "es" ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
          </h2>
          <div className="border-t border-huntsman-stone">
            {data.faqs.map((faq, i) => (
              <details key={i} className="group border-b border-huntsman-stone py-5" open={i === 0}>
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4">
                  <span className="font-body text-base leading-6 font-medium text-huntsman-obsidian">{faq.question}</span>
                  <span className="material-symbols-outlined text-base text-huntsman-slate group-open:rotate-45 transition-transform shrink-0">add</span>
                </summary>
                <p className="font-body text-[14px] leading-6 text-huntsman-slate pt-2 max-w-2xl">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-huntsman-obsidian py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-4 md:px-8 text-center">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
            {lang === "es" ? "Su Comisión" : "Your Commission"}
          </span>
          <h2 className="font-display text-[28px] leading-8 md:text-[36px] md:leading-10 text-white mb-4">
            {lang === "es" ? "¿Listo para comenzar?" : "Ready to begin?"}
          </h2>
          <p className="font-body text-[15px] leading-7 text-white/50 mb-6 max-w-lg mx-auto">
            {lang === "es"
              ? "28 medidas posturales, telas de Loro Piana y Dormeuil, y un patrón archivado bajo su nombre."
              : "28 posture measurements, cloth from Loro Piana and Dormeuil, and a pattern archived under your name."}
          </p>
          <Link href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
              {lang === "es" ? "Iniciar Comisión" : "Begin Commission"}
            </span>
            <span className="material-symbols-outlined text-sm">east</span>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}

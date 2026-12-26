"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { type CollectionItem, collectionItems } from "@/data/collectionItems";
import { useLang } from "@/lib/LangContext";
import { renderMarkdown } from "@/lib/markdown";
import { useScrollReveal } from "@/lib/useScrollReveal";
import Header from "./Header";
import CommissionForm from "./CommissionForm";
import Footer from "./Footer";

export default function CollectionDetail({ item }: { item: CollectionItem }) {
  const { lang } = useLang();
  const [progress, setProgress] = useState(0);
  const revealRef = useScrollReveal();

  const t = useMemo(() => {
    if (lang === "es" && item.translations?.es) return item.translations.es;
    return null;
  }, [lang, item]);

  const title = t?.title ?? item.title;
  const constructionContent = t?.constructionContent ?? item.constructionContent;
  const stylesContent = t?.stylesContent ?? item.stylesContent;
  const fabricTable = t?.fabricTable ?? item.fabricTable;
  const occasions = t?.occasions ?? item.occasions;
  const processSteps = t?.processSteps ?? item.processSteps;
  const testimonials = t?.testimonials ?? item.testimonials;
  const faqs = t?.faqs ?? item.faqs;

  const constructionHtml = useMemo(() => renderMarkdown(constructionContent), [constructionContent]);
  const stylesHtml = useMemo(() => renderMarkdown(stylesContent), [stylesContent]);

  const related = collectionItems.filter((c) => c.id !== item.id && c.constructionContent).slice(0, 3);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // JSON-LD
  const founderPerson = {
    "@type": "Person",
    name: "Felix Suarez",
    jobTitle: "Master Cutter & Founder",
  };
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    provider: {
      "@type": "LocalBusiness",
      name: "Suarez e Hijos",
      founder: founderPerson,
      address: { "@type": "PostalAddress", addressRegion: "NJ", addressCountry: "US" },
    },
    description: t?.excerpt ?? item.excerpt,
    image: item.heroImage,
    areaServed: ["New York", "New Jersey", "Palm Beach", "Chicago", "Dallas", "Beverly Hills"],
    serviceType: "Bespoke Tailoring",
  };
  const faqJsonLd = faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
  } : null;

  return (
    <div ref={revealRef}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}

      {/* Reading progress */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div className="h-full bg-huntsman-oxblood transition-[width] duration-100" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-huntsman-obsidian">
        <Header />
      </div>

      {/* ═══════ HERO — Full-screen immersive ═══════ */}
      <section className="relative min-h-[70vh] md:min-h-[85vh] flex items-end overflow-hidden bg-huntsman-obsidian">
        <Image src={item.heroImage} alt={item.heroAlt} fill className="object-cover parallax-zoom" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
        <div className="relative z-10 max-w-[1360px] mx-auto px-4 md:px-8 pb-16 md:pb-24 pt-32 w-full">
          <div className="flex items-center gap-3 mb-5" data-reveal data-reveal-delay="100">
            <Link href="/collections" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase hover:text-white transition-colors">
              {lang === "es" ? "Colecciones" : "Collections"}
            </Link>
            <span className="text-white/20">/</span>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{title}</span>
          </div>
          <h1 className="font-display text-[40px] leading-[44px] md:text-[64px] md:leading-[68px] lg:text-[72px] lg:leading-[76px] md:tracking-[-1px] text-white max-w-3xl" data-reveal data-reveal-delay="200">
            {title}
          </h1>
          <p className="font-body text-[16px] leading-7 text-white/60 max-w-xl mt-6" data-reveal data-reveal-delay="400">
            {t?.excerpt ?? item.excerpt}
          </p>
          <div className="flex items-center gap-6 mt-8" data-reveal data-reveal-delay="500">
            <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300">
              <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                {lang === "es" ? "Iniciar Comisión" : "Begin Commission"}
              </span>
              <span className="material-symbols-outlined text-sm">east</span>
            </a>
            <a href="#the-craft" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/50 uppercase hover:text-white transition-colors">
              {lang === "es" ? "Descubrir más" : "Discover more"} ↓
            </a>
          </div>
        </div>
      </section>

      {/* ═══════ CONSTRUCTION — Split layout: image left, text right ═══════ */}
      {constructionContent && (
        <section id="the-craft" className="py-20 md:py-32">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              {/* Image side */}
              <div className="relative" data-reveal="slide-left">
                <div className="aspect-[4/5] relative overflow-hidden">
                  <Image src={item.heroImage} alt={`${title} construction detail`} fill className="object-cover" sizes="50vw" />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-6 -right-4 md:right-8 bg-huntsman-obsidian text-white p-5 md:p-6 max-w-[200px]">
                  <span className="font-display text-[36px] leading-none text-huntsman-oxblood">35</span>
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase block mt-1">
                    {lang === "es" ? "Horas a mano" : "Hours by hand"}
                  </span>
                </div>
              </div>

              {/* Text side */}
              <div data-reveal="slide-right" data-reveal-delay="200">
                <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-4">
                  {lang === "es" ? "Cómo Se Construye" : "How It's Made"}
                </span>
                <div className="prose-collection">
                  <article dangerouslySetInnerHTML={{ __html: constructionHtml }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════ INLINE CTA 1 — after construction ═══════ */}
      <div className="py-12 md:py-16 bg-huntsman-ivory border-t border-b border-huntsman-stone" data-reveal="fade">
        <div className="max-w-3xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-[22px] leading-7 md:text-[26px] md:leading-8 text-huntsman-obsidian">
              {lang === "es" ? "Toque la Tela. Vea la Construcción." : "Touch the Cloth. See the Construction."}
            </h3>
            <p className="font-body text-[14px] leading-6 mt-1 text-huntsman-slate">
              {lang === "es" ? "Felix Suarez le presenta telas curadas de los mejores molinos del mundo — en su oficina, club o residencia." : "Felix Suarez walks you through curated cloth books from the world's finest mills — at your office, club, or residence."}
            </p>
          </div>
          <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 shrink-0 bg-huntsman-obsidian text-white hover:bg-huntsman-oxblood transition-all duration-300">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
              {lang === "es" ? "Reservar Cita Privada" : "Book a Private Fitting"}
            </span>
            <span className="material-symbols-outlined text-sm">east</span>
          </a>
        </div>
      </div>

      {/* ═══════ FULL-BLEED IMAGE BREAK ═══════ */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <Image src={item.heroImage} alt={`${title} detail`} fill className="object-cover object-center" sizes="100vw" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center px-4" data-reveal data-reveal-delay="200">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-white/60 uppercase block mb-3">
              {lang === "es" ? "Construcción Full-Canvas" : "Full-Canvas Construction"}
            </span>
            <p className="font-display text-[28px] leading-8 md:text-[40px] md:leading-[46px] text-white max-w-2xl italic">
              {lang === "es"
                ? '"Sin semi-medida. Sin confección. Sin excepciones."'
                : '"No made-to-measure. No off-the-rack. No exceptions."'}
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ STYLES — Reversed split: text left, image right ═══════ */}
      {stylesContent && (
        <section className="py-20 md:py-32 bg-huntsman-ivory">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
              {/* Text side */}
              <div data-reveal="slide-left">
                <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-4">
                  {lang === "es" ? "Siluetas y Estilos" : "Silhouettes & Styles"}
                </span>
                <article dangerouslySetInnerHTML={{ __html: stylesHtml }} />
              </div>

              {/* Image side */}
              <div className="relative lg:sticky lg:top-24" data-reveal="slide-right" data-reveal-delay="200">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image src={item.heroImage} alt={`${title} styles`} fill className="object-cover object-top" sizes="50vw" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ═══════ INLINE CTA 2 — after styles ═══════ */}
      <div className="py-12 md:py-16 bg-huntsman-obsidian" data-reveal="fade">
        <div className="max-w-3xl mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-[22px] leading-7 md:text-[26px] md:leading-8 text-white">
              {lang === "es" ? "Su Patrón, Archivado de por Vida" : "Your Pattern, Archived for Life"}
            </h3>
            <p className="font-body text-[14px] leading-6 mt-1 text-white/50">
              {lang === "es" ? "Cada comisión comienza con 28 medidas posturales. Su patrón personal viaja con nosotros a cada ciudad." : "Every commission starts with 28 posture measurements. Your personal pattern travels with us to every city."}
            </p>
          </div>
          <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 shrink-0 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300">
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
              {lang === "es" ? "Comenzar Su Comisión" : "Begin Your Commission"}
            </span>
            <span className="material-symbols-outlined text-sm">east</span>
          </a>
        </div>
      </div>

      {/* ═══════ VIDEO PLACEHOLDER ═══════ */}
      <section className="bg-huntsman-obsidian py-20 md:py-28" data-reveal="fade">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <div className="aspect-video relative overflow-hidden border border-white/10 group cursor-pointer">
            <Image src={item.heroImage} alt={`${title} process video`} fill className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500" sizes="100vw" />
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
                {lang === "es" ? "El proceso de construcción a mano" : "The hand-construction process"}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ FABRIC TABLE — Elegant cards ═══════ */}
      {fabricTable.length > 0 && (
        <section className="py-20 md:py-32">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <div className="max-w-xl mb-12" data-reveal>
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
                {lang === "es" ? "Telas Disponibles" : "Available Cloths"}
              </span>
              <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-huntsman-obsidian">
                {lang === "es" ? "Los Mejores Molinos del Mundo" : "The World's Finest Mills"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {fabricTable.map((row, i) => (
                <div key={i} className="border border-huntsman-stone p-6 md:p-8 flex flex-col gap-3 hover:border-huntsman-oxblood transition-colors duration-300" data-reveal data-reveal-delay={i * 100}>
                  <span className="font-display text-xl leading-6 text-huntsman-obsidian">{row.mill}</span>
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">{row.weight}</span>
                  <p className="font-body text-[13px] leading-5 text-huntsman-slate">{row.character}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ OCCASIONS — Horizontal scroll cards ═══════ */}
      {occasions.length > 0 && (
        <section className="bg-huntsman-obsidian py-20 md:py-28 overflow-hidden">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <div className="max-w-xl mb-10" data-reveal>
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
                {lang === "es" ? "Ocasiones" : "Occasions"}
              </span>
              <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-white">
                {lang === "es" ? "Dónde Usarlo" : "Where to Wear It"}
              </h2>
            </div>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-8 pb-4 snap-x snap-mandatory">
            {occasions.map((occ, i) => {
              const [bold, ...rest] = occ.split(" — ");
              return (
                <div key={i} className="min-w-[280px] md:min-w-[340px] snap-start bg-white/[0.04] border border-white/10 p-6 md:p-8 flex flex-col gap-3 shrink-0" data-reveal data-reveal-delay={i * 100}>
                  <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl leading-6 text-white">{bold}</span>
                  {rest.length > 0 && <p className="font-body text-[13px] leading-5 text-white/40">{rest.join(" — ")}</p>}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════ PROCESS — Visual timeline ═══════ */}
      {processSteps.length > 0 && (
        <section className="py-20 md:py-32">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <div className="max-w-xl mb-16" data-reveal>
              <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
                {lang === "es" ? "El Proceso" : "The Process"}
              </span>
              <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-huntsman-obsidian">
                {lang === "es" ? "Del Patrón a la Prenda" : "From Pattern to Garment"}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {processSteps.map((step, i) => (
                <div key={i} className="relative" data-reveal data-reveal-delay={i * 200}>
                  {/* Step number */}
                  <div className="flex items-center gap-4 mb-6">
                    <span className="w-14 h-14 rounded-full border-2 border-huntsman-oxblood text-huntsman-oxblood flex items-center justify-center font-display text-[24px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < processSteps.length - 1 && (
                      <div className="hidden md:block flex-1 h-px bg-huntsman-stone" />
                    )}
                  </div>
                  <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase block mb-2">{step.week}</span>
                  <h3 className="font-display text-[22px] leading-7 text-huntsman-obsidian mb-3">{step.title}</h3>
                  <p className="font-body text-[14px] leading-6 text-huntsman-slate">{step.description}</p>
                </div>
              ))}
            </div>
            {/* CTA after process timeline */}
            <div className="text-center mt-16" data-reveal>
              <a href="/#commission" className="inline-flex items-center gap-2 px-8 py-4 bg-huntsman-oxblood text-white hover:bg-huntsman-obsidian transition-all duration-300">
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase">
                  {lang === "es" ? "Comenzar Su Comisión" : "Start Your Commission"}
                </span>
                <span className="material-symbols-outlined text-sm">east</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* ═══════ TESTIMONIALS — Large quotes ═══════ */}
      {testimonials.length > 0 && (
        <section className="bg-huntsman-ivory py-20 md:py-28 border-t border-huntsman-stone">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-12" data-reveal>
              {lang === "es" ? "Opiniones de Clientes" : "Client Testimonials"}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
              {testimonials.map((test, i) => (
                <div key={i} className="flex flex-col gap-6" data-reveal data-reveal-delay={i * 150}>
                  <span className="font-display text-[48px] leading-none text-huntsman-oxblood/20">&ldquo;</span>
                  <p className="font-body text-[16px] leading-7 text-huntsman-obsidian -mt-8">{test.quote}</p>
                  <div className="mt-auto pt-6 border-t border-huntsman-stone">
                    <span className="font-body text-[14px] leading-5 font-medium text-huntsman-obsidian block">{test.name}</span>
                    <span className="font-body text-[12px] leading-4 text-huntsman-slate block mt-1">{test.role}</span>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="material-symbols-outlined text-xs text-huntsman-oxblood">location_on</span>
                      <span className="font-body text-[11px] leading-[14px] tracking-[1.5px] text-huntsman-slate uppercase">{test.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══════ COMMISSION FORM ═══════ */}
      <CommissionForm defaultGarment={item.garmentValue} />

      {/* ═══════ FAQs ═══════ */}
      {faqs.length > 0 && (
        <section className="py-20 md:py-28 border-t border-huntsman-stone">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <h2 className="font-display text-[32px] leading-9 md:text-[40px] md:leading-[46px] text-huntsman-obsidian mb-10" data-reveal>
              {lang === "es" ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
            </h2>
            <div className="border-t border-huntsman-stone">
              {faqs.map((faq, i) => (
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
      )}

      {/* ═══════ RELATED — Full-bleed image cards ═══════ */}
      {related.length > 0 && (
        <section className="bg-huntsman-obsidian py-20 md:py-28">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <h2 className="font-display text-[28px] leading-8 text-white mb-10" data-reveal>
              {lang === "es" ? "Otras Colecciones" : "Other Collections"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((c, i) => {
                const rTitle = lang === "es" && c.translations?.es?.title ? c.translations.es.title : c.title;
                return (
                  <Link key={c.id} href={`/collections/${c.slug}`} className="group flex flex-col gap-4" data-reveal data-reveal-delay={i * 150}>
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <Image src={c.heroImage} alt={rTitle} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
                    </div>
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl leading-6 text-white group-hover:text-huntsman-oxblood transition-colors">{rTitle}</h3>
                      <span className="material-symbols-outlined text-sm text-white/30 group-hover:text-huntsman-oxblood group-hover:translate-x-1 transition-all">east</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Back link */}
      <div className="bg-huntsman-white py-8 border-t border-huntsman-stone">
        <div className="max-w-[1360px] mx-auto px-4 md:px-8">
          <Link href="/collections" className="inline-flex items-center gap-2 font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase hover:text-huntsman-oxblood">
            <span className="material-symbols-outlined text-sm">west</span>
            {lang === "es" ? "Volver a Colecciones" : "Back to Collections"}
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

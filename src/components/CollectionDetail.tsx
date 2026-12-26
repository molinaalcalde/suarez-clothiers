"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { type CollectionItem, collectionItems } from "@/data/collectionItems";
import { useLang } from "@/lib/LangContext";
import { renderMarkdown } from "@/lib/markdown";
import Header from "./Header";
import CommissionForm from "./CommissionForm";
import Footer from "./Footer";

export default function CollectionDetail({ item }: { item: CollectionItem }) {
  const { lang } = useLang();
  const [progress, setProgress] = useState(0);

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

  // JSON-LD: Service + FAQPage
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: title,
    provider: {
      "@type": "LocalBusiness",
      name: "Suarez e Hijos",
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
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      {faqJsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />}

      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[3px] bg-transparent">
        <div className="h-full bg-huntsman-oxblood transition-[width] duration-100" style={{ width: `${progress}%` }} />
      </div>

      <div className="bg-huntsman-obsidian">
        <Header />
      </div>

      {/* Hero */}
      <section className="relative min-h-[50vh] md:min-h-[60vh] flex items-end overflow-hidden bg-huntsman-obsidian">
        <Image src={item.heroImage} alt={item.heroAlt} fill className="object-cover" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 pb-12 pt-32 w-full">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/collections" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase hover:text-white">
              {lang === "es" ? "Colecciones" : "Collections"}
            </Link>
            <span className="text-white/30">/</span>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">
              {title}
            </span>
          </div>
          <h1 className="font-display text-[32px] leading-9 md:text-[48px] md:leading-[54px] md:tracking-[-0.4px] text-white mb-4">
            {title}
          </h1>
          <p className="font-body text-[15px] leading-7 text-white/70 max-w-2xl">
            {t?.excerpt ?? item.excerpt}
          </p>
        </div>
      </section>

      {/* Construction: How It's Made */}
      {constructionContent && (
        <section className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-6">
            {lang === "es" ? "Cómo Se Construye" : "How It's Made"}
          </span>
          <article dangerouslySetInnerHTML={{ __html: constructionHtml }} />
        </section>
      )}

      {/* Styles & Silhouettes */}
      {stylesContent && (
        <section className="bg-huntsman-ivory border-t border-b border-huntsman-stone">
          <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 md:py-16">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-6">
              {lang === "es" ? "Siluetas y Estilos" : "Silhouettes & Styles"}
            </span>
            <article dangerouslySetInnerHTML={{ __html: stylesHtml }} />
          </div>
        </section>
      )}

      {/* Fabric Table */}
      {fabricTable.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-6">
            {lang === "es" ? "Telas Disponibles" : "Available Cloths"}
          </span>
          <div className="overflow-x-auto">
            <table className="w-full border border-huntsman-stone">
              <thead className="bg-huntsman-ivory">
                <tr>
                  <th className="px-4 py-3 text-left font-body text-[11px] tracking-[2px] font-semibold uppercase text-huntsman-slate">{lang === "es" ? "Molino" : "Mill"}</th>
                  <th className="px-4 py-3 text-left font-body text-[11px] tracking-[2px] font-semibold uppercase text-huntsman-slate">{lang === "es" ? "Peso" : "Weight"}</th>
                  <th className="px-4 py-3 text-left font-body text-[11px] tracking-[2px] font-semibold uppercase text-huntsman-slate">{lang === "es" ? "Carácter" : "Character"}</th>
                </tr>
              </thead>
              <tbody>
                {fabricTable.map((row, i) => (
                  <tr key={i}>
                    <td className="px-4 py-3 font-body text-[14px] text-huntsman-obsidian border-t border-huntsman-stone font-medium">{row.mill}</td>
                    <td className="px-4 py-3 font-body text-[14px] text-huntsman-obsidian border-t border-huntsman-stone">{row.weight}</td>
                    <td className="px-4 py-3 font-body text-[14px] text-huntsman-slate border-t border-huntsman-stone">{row.character}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Occasions */}
      {occasions.length > 0 && (
        <section className="bg-huntsman-obsidian py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-6">
              {lang === "es" ? "Ocasiones" : "Occasions"}
            </span>
            <div className="flex flex-col gap-6">
              {occasions.map((occ, i) => {
                const [bold, ...rest] = occ.split(" — ");
                return (
                  <div key={i} className="border-l-2 border-huntsman-oxblood/40 pl-5">
                    <span className="font-display text-lg leading-6 text-white block mb-1">{bold}</span>
                    {rest.length > 0 && <p className="font-body text-[14px] leading-6 text-white/50">{rest.join(" — ")}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Process Timeline */}
      {processSteps.length > 0 && (
        <section className="border-t border-huntsman-stone py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-8">
              {lang === "es" ? "El Proceso" : "The Process"}
            </span>
            <div className="flex flex-col gap-10">
              {processSteps.map((step, i) => (
                <div key={i} className="grid grid-cols-[auto_1fr] gap-6 items-start">
                  <div className="flex flex-col items-center gap-2">
                    <span className="w-10 h-10 rounded-full bg-huntsman-oxblood text-white flex items-center justify-center font-body text-[12px] font-semibold tracking-wider">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < processSteps.length - 1 && <div className="w-px h-full bg-huntsman-stone min-h-[40px]" />}
                  </div>
                  <div>
                    <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-slate uppercase block mb-1">{step.week}</span>
                    <h3 className="font-display text-xl leading-6 text-huntsman-obsidian mb-2">{step.title}</h3>
                    <p className="font-body text-[14px] leading-6 text-huntsman-slate">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-huntsman-ivory border-t border-huntsman-stone py-12 md:py-16">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-8">
              {lang === "es" ? "Opiniones de Clientes" : "Client Testimonials"}
            </span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((test, i) => (
                <div key={i} className="bg-white p-6 md:p-8 flex flex-col gap-4 border border-huntsman-stone">
                  <span className="material-symbols-outlined text-2xl text-huntsman-oxblood/30">format_quote</span>
                  <p className="font-body text-[15px] leading-7 text-huntsman-obsidian italic">&ldquo;{test.quote}&rdquo;</p>
                  <div className="mt-auto pt-4 border-t border-huntsman-stone">
                    <span className="font-body text-[13px] leading-5 font-medium text-huntsman-obsidian block">{test.name}</span>
                    <span className="font-body text-[12px] leading-4 text-huntsman-slate block mt-0.5">{test.role}</span>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="material-symbols-outlined text-xs text-huntsman-slate">location_on</span>
                      <span className="font-body text-[11px] leading-[14px] tracking-[1.5px] text-huntsman-slate uppercase">{test.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Commission Form */}
      <CommissionForm defaultGarment={item.garmentValue} />

      {/* FAQ Section */}
      {faqs.length > 0 && (
        <section className="border-t border-huntsman-stone py-12 md:py-16">
          <div className="max-w-3xl mx-auto px-4 md:px-8">
            <h2 className="font-display text-[28px] leading-8 text-huntsman-obsidian mb-8">
              {lang === "es" ? "Preguntas Frecuentes" : "Frequently Asked Questions"}
            </h2>
            <div className="border-t border-huntsman-stone">
              {faqs.map((faq, i) => (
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
      )}

      {/* Related Collections */}
      {related.length > 0 && (
        <section className="bg-huntsman-ivory border-t border-huntsman-stone py-12 md:py-16">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <h2 className="font-display text-[28px] leading-8 text-huntsman-obsidian mb-8">
              {lang === "es" ? "Otras Colecciones" : "Other Collections"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((c) => {
                const rTitle = lang === "es" && c.translations?.es?.title ? c.translations.es.title : c.title;
                return (
                  <Link key={c.id} href={`/collections/${c.slug}`} className="group flex flex-col gap-3">
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <Image src={c.heroImage} alt={rTitle} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" />
                    </div>
                    <h3 className="font-display text-xl leading-6 text-huntsman-obsidian group-hover:text-huntsman-oxblood transition-colors">{rTitle}</h3>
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
    </>
  );
}

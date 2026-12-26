"use client";

import Image from "next/image";
import Link from "next/link";
import { collectionItems } from "@/data/collectionItems";
import { useLang } from "@/lib/LangContext";
import Header from "./Header";
import Footer from "./Footer";

export default function CollectionsIndex() {
  const { lang } = useLang();

  return (
    <>
      <div className="bg-huntsman-obsidian">
        <Header />
      </div>

      {/* Hero */}
      <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-end overflow-hidden bg-huntsman-obsidian">
        <Image src="/images/hero-cigar-lounge.jpg" alt="Suarez e Hijos bespoke collections" fill className="object-cover opacity-40" sizes="100vw" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 pb-12 pt-32 w-full">
          <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
            {lang === "es" ? "El Guardarropa Completo" : "The Complete Wardrobe"}
          </span>
          <h1 className="font-display text-[36px] leading-10 md:text-[52px] md:leading-[58px] md:tracking-[-0.5px] text-white mb-4">
            {lang === "es" ? "Colecciones" : "Collections"}
          </h1>
          <p className="font-body text-[15px] leading-7 text-white/60 max-w-xl">
            {lang === "es"
              ? "Cada prenda construida a mano. Full-canvas. 28 medidas posturales. Un patrón archivado bajo su nombre."
              : "Every garment built by hand. Full-canvas construction. 28 posture measurements. A pattern archived under your name."}
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collectionItems.map((item) => {
            const title = lang === "es" && item.translations?.es?.title ? item.translations.es.title : item.title;
            const excerpt = lang === "es" && item.translations?.es?.excerpt ? item.translations.es.excerpt : item.excerpt;
            return (
              <Link key={item.id} href={`/collections/${item.slug}`} className="group flex flex-col gap-4">
                <div className="aspect-[16/10] relative overflow-hidden">
                  <Image src={item.heroImage} alt={item.heroAlt} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                </div>
                <div className="flex flex-col gap-2">
                  <h2 className="font-display text-[22px] leading-7 text-huntsman-obsidian group-hover:text-huntsman-oxblood transition-colors">{title}</h2>
                  <p className="font-body text-[13px] leading-5 text-huntsman-slate line-clamp-2">{excerpt}</p>
                  <span className="inline-flex items-center gap-1.5 font-body text-[10px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase mt-1">
                    {lang === "es" ? "Explorar" : "Explore"}
                    <span className="material-symbols-outlined text-xs transition-transform group-hover:translate-x-1">east</span>
                  </span>
                </div>
              </Link>
            );
          })}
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

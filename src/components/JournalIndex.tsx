"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { journalArticles, journalCategories } from "@/data/journalArticles";
import { useLang } from "@/lib/LangContext";
import Header from "./Header";

export default function JournalIndex() {
  const { lang } = useLang();
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? journalArticles : journalArticles.filter((a) => a.category === filter);
  const featured = filtered[0];
  const rest = filtered.slice(1);

  const getTitle = (a: typeof journalArticles[0]) =>
    lang === "es" && a.translations?.es?.title ? a.translations.es.title : a.title;
  const getExcerpt = (a: typeof journalArticles[0]) =>
    lang === "es" && a.translations?.es?.excerpt ? a.translations.es.excerpt : a.excerpt;
  const getCategoryLabel = (a: typeof journalArticles[0]) =>
    lang === "es" && a.translations?.es?.categoryLabel ? a.translations.es.categoryLabel : a.categoryLabel;

  return (
    <>
      {/* Fixed header needs a backdrop here since we're on a light page */}
      <div className="bg-huntsman-obsidian">
        <Header />
        <div className="h-20" />
      </div>

      <main className="bg-huntsman-white min-h-screen">
        {/* Hero */}
        <section className="bg-huntsman-ivory border-b border-huntsman-stone py-16 md:py-20">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8 text-center">
            <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-3">
              {lang === "es" ? "El Diario" : "The Journal"}
            </span>
            <h1 className="font-display text-4xl md:text-[56px] md:leading-[62px] md:tracking-[-0.5px] text-huntsman-obsidian mb-4">
              {lang === "es" ? "Oficio, Estilo y Tela" : "Craft, Style & Cloth"}
            </h1>
            <p className="font-body text-[15px] leading-7 text-huntsman-slate max-w-xl mx-auto">
              {lang === "es"
                ? "Perspectivas de expertos sobre sastrería a medida, selección de telas y el arte de vestirse para las mejores ocasiones de la vida."
                : "Expert perspectives on bespoke tailoring, cloth selection, and the art of dressing for life\u2019s finest occasions."}
            </p>
          </div>
        </section>

        {/* Category filter */}
        <div className="border-b border-huntsman-stone sticky top-16 md:top-20 bg-huntsman-white z-30">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8 flex items-center gap-6 overflow-x-auto py-4">
            {journalCategories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setFilter(cat.value)}
                className={`font-body text-[11px] leading-[14px] tracking-[2px] font-semibold uppercase whitespace-nowrap transition-colors ${
                  filter === cat.value
                    ? "text-huntsman-oxblood border-b-2 border-huntsman-oxblood pb-1"
                    : "text-huntsman-slate hover:text-huntsman-obsidian pb-1"
                }`}
              >
                {lang === "es" ? cat.labelES : cat.labelEN}
              </button>
            ))}
          </div>
        </div>

        {/* Featured article */}
        {featured && (
          <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-12">
            <Link href={`/journal/${featured.slug}`} className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="aspect-[16/10] relative overflow-hidden">
                <Image
                  src={featured.image}
                  alt={getTitle(featured)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                />
              </div>
              <div className="flex flex-col gap-4">
                <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                  {getCategoryLabel(featured)} &middot; {featured.readTime} min
                </span>
                <h2 className="font-display text-[28px] leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian group-hover:text-huntsman-oxblood transition-colors">
                  {getTitle(featured)}
                </h2>
                <p className="font-body text-[15px] leading-7 text-huntsman-slate">
                  {getExcerpt(featured)}
                </p>
                <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 group-hover:text-huntsman-oxblood w-fit">
                  {lang === "es" ? "Leer Art\u00EDculo" : "Read Article"}
                </span>
              </div>
            </Link>
          </section>
        )}

        {/* Article grid */}
        {rest.length > 0 && (
          <section className="max-w-[1360px] mx-auto px-4 md:px-8 pb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {rest.map((article) => (
                <Link key={article.id} href={`/journal/${article.slug}`} className="group flex flex-col gap-3">
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <Image
                      src={article.image}
                      alt={getTitle(article)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized
                    />
                  </div>
                  <span className="font-body text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                    {getCategoryLabel(article)} &middot; {article.readTime} min
                  </span>
                  <h3 className="font-display text-xl leading-6 md:text-2xl md:leading-[30px] text-huntsman-obsidian group-hover:text-huntsman-oxblood transition-colors">
                    {getTitle(article)}
                  </h3>
                  <p className="font-body text-[13px] leading-[21px] text-huntsman-slate line-clamp-3">
                    {getExcerpt(article)}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </>
  );
}

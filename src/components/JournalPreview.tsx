"use client";

import Image from "next/image";
import Link from "next/link";
import { journalArticles } from "@/data/journalArticles";
import { useLang } from "@/lib/LangContext";
import ScrollReveal from "@/components/ScrollReveal";

export default function JournalPreview() {
  const { lang, t } = useLang();
  const articles = journalArticles.slice(0, 3);

  const getTitle = (a: typeof articles[0]) =>
    lang === "es" && a.translations?.es?.title ? a.translations.es.title : a.title;
  const getExcerpt = (a: typeof articles[0]) =>
    lang === "es" && a.translations?.es?.excerpt ? a.translations.es.excerpt : a.excerpt;
  const getCategoryLabel = (a: typeof articles[0]) =>
    lang === "es" && a.translations?.es?.categoryLabel ? a.translations.es.categoryLabel : a.categoryLabel;

  return (
    <section id="journal" className="py-16 sm:py-20 md:py-28 bg-huntsman-ivory border-b border-huntsman-stone">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-4 md:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-10 sm:mb-12">
            <div>
              <span className="font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase block mb-2">
                {t("journal.eyebrow")}
              </span>
              <h2 className="font-display text-[26px] leading-[30px] sm:text-[28px] sm:leading-8 md:text-4xl md:leading-[42px] md:tracking-[-0.3px] text-huntsman-obsidian">
                {t("journal.title")}
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 font-body text-[10px] sm:text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase underline underline-offset-4 hover:text-huntsman-oxblood w-fit"
            >
              {t("journal.viewAll")}
              <span className="material-symbols-outlined text-sm">east</span>
            </Link>
          </div>
        </ScrollReveal>

        {/* Featured + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Featured article (first) */}
          {articles[0] && (
            <ScrollReveal className="lg:col-span-7">
            <Link href={`/journal/${articles[0].slug}`} className="group flex flex-col gap-4 active:scale-[0.99] transition-transform">
              <div className="aspect-[16/10] relative overflow-hidden">
                <Image
                  src={articles[0].image}
                  alt={getTitle(articles[0])}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8">
                  <span className="font-body text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-white/70 uppercase block mb-2">
                    {getCategoryLabel(articles[0])} &middot; {articles[0].readTime} min
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl md:text-[32px] md:leading-9 text-white group-hover:text-huntsman-gold transition-colors">
                    {getTitle(articles[0])}
                  </h3>
                </div>
              </div>
            </Link>
            </ScrollReveal>
          )}

          {/* Side articles */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            {articles.slice(1).map((article, i) => (
              <ScrollReveal key={article.id} delay={(i + 1) * 0.1}>
              <Link href={`/journal/${article.slug}`} className="group flex gap-4 sm:gap-5 items-start active:scale-[0.98] transition-transform">
                <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-36 md:h-36 relative overflow-hidden shrink-0">
                  <Image
                    src={article.image}
                    alt={getTitle(article)}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="150px"
                  />
                </div>
                <div className="flex flex-col gap-1.5 sm:gap-2 py-0.5 sm:py-1 min-w-0">
                  <span className="font-body text-[9px] sm:text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                    {getCategoryLabel(article)} &middot; {article.readTime} min
                  </span>
                  <h3 className="font-display text-base sm:text-lg md:text-xl leading-5 sm:leading-6 text-huntsman-obsidian group-hover:text-huntsman-oxblood transition-colors">
                    {getTitle(article)}
                  </h3>
                  <p className="font-body text-[13px] leading-5 text-huntsman-slate line-clamp-2 hidden sm:block">
                    {getExcerpt(article)}
                  </p>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { type JournalArticle, journalArticles } from "@/data/journalArticles";
import { useLang } from "@/lib/LangContext";
import Header from "./Header";

function renderMarkdown(md: string): string {
  let html = md
    // Tables
    .replace(/^(\|.+\|)\n(\|[\s:|-]+\|)\n((?:\|.+\|\n?)+)/gm, (_match, header: string, _sep: string, body: string) => {
      const ths = header.split("|").filter(Boolean).map((c: string) => `<th class="px-4 py-3 text-left font-body text-[11px] tracking-[2px] font-semibold uppercase text-huntsman-slate">${c.trim()}</th>`).join("");
      const rows = body.trim().split("\n").map((row: string) => {
        const tds = row.split("|").filter(Boolean).map((c: string) => `<td class="px-4 py-3 font-body text-[14px] text-huntsman-obsidian border-t border-huntsman-stone">${c.trim()}</td>`).join("");
        return `<tr>${tds}</tr>`;
      }).join("");
      return `<div class="overflow-x-auto my-6"><table class="w-full border border-huntsman-stone"><thead class="bg-huntsman-ivory"><tr>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
    })
    // H2 with IDs
    .replace(/^## (.+)$/gm, (_m, text: string) => {
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return `<h2 id="${id}" class="font-display text-[28px] leading-8 md:text-[32px] md:leading-9 text-huntsman-obsidian mt-10 mb-4 scroll-mt-28">${text}</h2>`;
    })
    // H3
    .replace(/^### (.+)$/gm, '<h3 class="font-display text-xl leading-6 text-huntsman-obsidian mt-8 mb-3">$1</h3>')
    // Bold
    .replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-huntsman-obsidian">$1</strong>')
    // Links
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" class="text-huntsman-oxblood underline underline-offset-2 hover:text-huntsman-obsidian">$1</a>')
    // Unordered lists
    .replace(/^- (.+)$/gm, '<li class="font-body text-[15px] leading-7 text-huntsman-slate pl-1 ml-5 list-disc">$1</li>')
    // Paragraphs (non-empty lines that aren't already HTML)
    .replace(/^(?!<[a-z]|$)(.+)$/gm, '<p class="font-body text-[15px] leading-7 text-huntsman-slate mb-4">$1</p>');

  // Wrap consecutive <li> in <ul>
  html = html.replace(/((?:<li[^>]*>.*?<\/li>\n?)+)/g, '<ul class="my-4 space-y-1">$1</ul>');

  return html;
}

function extractHeadings(md: string): { id: string; text: string }[] {
  const headings: { id: string; text: string }[] = [];
  const regex = /^## (.+)$/gm;
  let match;
  while ((match = regex.exec(md)) !== null) {
    const text = match[1];
    const id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    headings.push({ id, text });
  }
  return headings;
}

export default function JournalArticlePage({ article }: { article: JournalArticle }) {
  const { lang } = useLang();
  const [progress, setProgress] = useState(0);

  const t = useMemo(() => {
    if (lang === "es" && article.translations?.es) return article.translations.es;
    return null;
  }, [lang, article]);

  const title = t?.title ?? article.title;
  const content = t?.content ?? article.content;
  const categoryLabel = t?.categoryLabel ?? article.categoryLabel;
  const faqs = t?.faqs ?? article.faqs;

  const headings = useMemo(() => extractHeadings(content), [content]);
  const htmlContent = useMemo(() => renderMarkdown(content), [content]);

  const related = journalArticles.filter((a) => a.category === article.category && a.id !== article.id).slice(0, 3);

  // Reading progress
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    image: article.image,
    datePublished: article.date,
    author: { "@type": "Organization", name: article.author },
    publisher: { "@type": "Organization", name: "Suarez Clothiers" },
    timeRequired: `PT${article.readTime}M`,
    inLanguage: lang,
    articleSection: categoryLabel,
    keywords: (t?.tags ?? article.tags).join(", "),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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
        <Image src={article.image} alt={title} fill className="object-cover" sizes="100vw" priority unoptimized />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 pb-12 pt-32 w-full">
          <div className="flex items-center gap-3 mb-4">
            <Link href="/journal" className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-white/60 uppercase hover:text-white">
              {lang === "es" ? "Diario" : "Journal"}
            </Link>
            <span className="text-white/30">/</span>
            <span className="font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-oxblood uppercase">
              {categoryLabel}
            </span>
          </div>
          <h1 className="font-display text-[32px] leading-9 md:text-[48px] md:leading-[54px] md:tracking-[-0.4px] text-white mb-4">
            {title}
          </h1>
          <div className="flex items-center gap-4 text-white/60">
            <span className="font-body text-[13px]">{article.author}</span>
            <span>&middot;</span>
            <span className="font-body text-[13px]">{article.readTime} min</span>
            <span>&middot;</span>
            <time className="font-body text-[13px]">{new Date(article.date).toLocaleDateString(lang === "es" ? "es-ES" : "en-US", { year: "numeric", month: "long", day: "numeric" })}</time>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <section className="max-w-[1360px] mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main content */}
          <article className="lg:col-span-8" dangerouslySetInnerHTML={{ __html: htmlContent }} />

          {/* Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 flex flex-col gap-8">
              {/* TOC */}
              {headings.length > 0 && (
                <nav className="bg-huntsman-ivory border border-huntsman-stone p-6 flex flex-col gap-3">
                  <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-slate uppercase">
                    {lang === "es" ? "En Este Art\u00EDculo" : "In This Article"}
                  </span>
                  {headings.map((h) => (
                    <a key={h.id} href={`#${h.id}`} className="font-body text-[13px] leading-5 text-huntsman-slate hover:text-huntsman-oxblood transition-colors">
                      {h.text}
                    </a>
                  ))}
                </nav>
              )}

              {/* CTA */}
              <div className="bg-huntsman-obsidian p-6 flex flex-col gap-4">
                <span className="font-body text-[11px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">
                  {lang === "es" ? "Su Comisi\u00F3n" : "Your Commission"}
                </span>
                <p className="font-display text-xl leading-6 text-white">
                  {lang === "es" ? "Listo para comenzar?" : "Ready to begin?"}
                </p>
                <p className="font-body text-[13px] leading-5 text-white/50">
                  {lang === "es"
                    ? "28 medidas posturales, telas de Loro Piana y Dormeuil, y un patr\u00F3n archivado bajo su nombre."
                    : "28 posture measurements, cloth from Loro Piana and Dormeuil, and a pattern archived under your name."}
                </p>
                <Link href="/#commission" className="inline-flex items-center gap-2 px-6 py-3 bg-huntsman-oxblood text-white hover:bg-white hover:text-huntsman-obsidian transition-all duration-300 w-fit">
                  <span className="font-body text-[10px] leading-[14px] tracking-[2px] font-semibold uppercase">
                    {lang === "es" ? "Iniciar Comisi\u00F3n" : "Begin Commission"}
                  </span>
                  <span className="material-symbols-outlined text-sm">east</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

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

      {/* Related articles */}
      {related.length > 0 && (
        <section className="bg-huntsman-ivory border-t border-huntsman-stone py-12 md:py-16">
          <div className="max-w-[1360px] mx-auto px-4 md:px-8">
            <h2 className="font-display text-[28px] leading-8 text-huntsman-obsidian mb-8">
              {lang === "es" ? "Art\u00EDculos Relacionados" : "Related Articles"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((a) => {
                const rTitle = lang === "es" && a.translations?.es?.title ? a.translations.es.title : a.title;
                const rCat = lang === "es" && a.translations?.es?.categoryLabel ? a.translations.es.categoryLabel : a.categoryLabel;
                return (
                  <Link key={a.id} href={`/journal/${a.slug}`} className="group flex flex-col gap-3">
                    <div className="aspect-[16/10] relative overflow-hidden">
                      <Image src={a.image} alt={rTitle} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="33vw" unoptimized />
                    </div>
                    <span className="font-body text-[10px] leading-[14px] tracking-[2.5px] font-semibold text-huntsman-oxblood uppercase">{rCat}</span>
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
          <Link href="/journal" className="inline-flex items-center gap-2 font-body text-[11px] leading-[14px] tracking-[2px] font-semibold text-huntsman-obsidian uppercase hover:text-huntsman-oxblood">
            <span className="material-symbols-outlined text-sm">west</span>
            {lang === "es" ? "Volver al Diario" : "Back to Journal"}
          </Link>
        </div>
      </div>
    </>
  );
}

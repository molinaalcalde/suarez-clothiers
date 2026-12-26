import { Metadata } from "next";
import { notFound } from "next/navigation";
import { journalArticles } from "@/data/journalArticles";
import JournalArticlePage from "@/components/JournalArticlePage";
import { LangProvider } from "@/lib/LangContext";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return journalArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.metaTitle,
    description: article.metaDescription,
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
      images: [{ url: article.image, width: 1200, height: 630 }],
    },
    alternates: {
      languages: {
        en: `/journal/${article.slug}`,
        es: `/journal/${article.slug}`,
      },
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = journalArticles.find((a) => a.slug === slug);
  if (!article) notFound();

  return (
    <LangProvider>
      <JournalArticlePage article={article} />
    </LangProvider>
  );
}

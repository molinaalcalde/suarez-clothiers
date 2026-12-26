import { Metadata } from "next";
import { notFound } from "next/navigation";
import { collectionItems } from "@/data/collectionItems";
import CollectionDetail from "@/components/CollectionDetail";
import { LangProvider } from "@/lib/LangContext";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return collectionItems.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = collectionItems.find((c) => c.slug === slug);
  if (!item) return {};
  return {
    title: item.metaTitle,
    description: item.metaDescription,
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      type: "website",
      images: [{ url: item.heroImage, width: 1200, height: 630 }],
    },
    alternates: {
      languages: {
        en: `/collections/${item.slug}`,
        es: `/collections/${item.slug}`,
      },
    },
  };
}

export default async function CollectionPage({ params }: Props) {
  const { slug } = await params;
  const item = collectionItems.find((c) => c.slug === slug);
  if (!item) notFound();

  return (
    <LangProvider>
      <CollectionDetail item={item} />
    </LangProvider>
  );
}

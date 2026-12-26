import { Metadata } from "next";
import CollectionsIndex from "@/components/CollectionsIndex";
import { LangProvider } from "@/lib/LangContext";

export const metadata: Metadata = {
  title: "Collections — Bespoke Tailoring | Suarez e Hijos",
  description: "Full-canvas bespoke suits, wedding suits, coats, trousers, shirts, and casual tailoring. Every garment built by hand. Suarez e Hijos — New Jersey & New York.",
  openGraph: {
    title: "Collections — Bespoke Tailoring | Suarez e Hijos",
    description: "Full-canvas bespoke suits, wedding suits, coats, trousers, shirts, and casual tailoring. Every garment built by hand.",
    type: "website",
    images: [{ url: "/images/hero-cigar-lounge.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    languages: {
      en: "/collections",
      es: "/collections",
    },
  },
};

export default function CollectionsPage() {
  return (
    <LangProvider>
      <CollectionsIndex />
    </LangProvider>
  );
}

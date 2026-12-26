import { Metadata } from "next";
import CraftPage from "@/components/CraftPage";
import { LangProvider } from "@/lib/LangContext";

export const metadata: Metadata = {
  title: "The Craft — Bespoke Tailoring Process | Suarez e Hijos",
  description: "35 hours of hand construction. 28 posture measurements. Full-canvas bespoke tailoring with cloth from Loro Piana, Dormeuil, and Holland & Sherry. Discover the craft behind Suarez e Hijos.",
  openGraph: {
    title: "The Craft — Bespoke Tailoring Process | Suarez e Hijos",
    description: "35 hours of hand construction. 28 posture measurements. Full-canvas bespoke tailoring.",
    type: "website",
    images: [{ url: "/images/craft.jpg", width: 1200, height: 630 }],
  },
  alternates: {
    languages: {
      en: "/the-craft",
      es: "/the-craft",
    },
  },
};

export default function TheCraftPage() {
  return (
    <LangProvider>
      <CraftPage />
    </LangProvider>
  );
}

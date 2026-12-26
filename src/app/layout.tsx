import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0D0D0D",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://suarezclothiers.com"),
  title: {
    default: "Suarez e Hijos | Bespoke Menswear — Golf, Dining, Galas & Cigar Club",
    template: "%s | Suarez e Hijos",
  },
  description:
    "Suarez e Hijos crafts bespoke full-canvas suits, performance golf tailoring, fine-dining sport coats, black-tie dinner jackets, and cigar-lounge attire by private appointment across New York, Palm Beach, Chicago, Dallas, and Beverly Hills.",
  keywords: [
    "bespoke suits",
    "custom tailoring",
    "Savile Row",
    "bespoke menswear",
    "golf tailoring",
    "cigar lounge attire",
    "black tie dinner jacket",
    "fine dining sport coat",
    "New York tailor",
    "Palm Beach tailor",
    "full canvas suit",
    "Loro Piana",
    "Dormeuil",
    "private fitting",
    "luxury menswear",
    "custom suits New York",
    "bespoke tailor USA",
  ],
  authors: [{ name: "Suarez e Hijos" }],
  creator: "Suarez e Hijos",
  publisher: "Suarez e Hijos",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_US",
    siteName: "Suarez e Hijos",
    title: "Suarez e Hijos — Bespoke Tailoring for Golf, Fine Dining, Galas & Cigar Lounges",
    description:
      "Private-appointment Savile-grade bespoke menswear engineered to your posture across the United States.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Suarez e Hijos — Bespoke Menswear",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suarez e Hijos — Bespoke Menswear",
    description:
      "Private-appointment Savile-grade bespoke menswear across New York, Palm Beach, Chicago, Dallas, and Beverly Hills.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "es-US": "/?lang=es",
    },
  },
  category: "Fashion",
  verification: {
    // Add your verification codes here
    // google: "your-google-verification-code",
    // yandex: "your-yandex-verification-code",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://suarezclothiers.com/#business",
      name: "Suarez e Hijos",
      alternateName: "Suarez — Suarez e Hijos",
      description:
        "Bespoke menswear house crafting structured full-canvas suits, performance golf tailoring, evening black-tie, and loungewear by private appointment.",
      url: "https://suarezclothiers.com",
      telephone: "+12125550194",
      email: "concierge@suarezclothiers.com",
      founder: {
        "@type": "Person",
        name: "Suarez e Hijos",
        jobTitle: "Bespoke Tailoring House",
      },
      areaServed: [
        { "@type": "City", name: "New York" },
        { "@type": "State", name: "New Jersey" },
        { "@type": "City", name: "Palm Beach" },
        { "@type": "City", name: "Chicago" },
        { "@type": "City", name: "Dallas" },
        { "@type": "City", name: "Beverly Hills" },
      ],
      serviceType: [
        "Bespoke Suit Tailoring",
        "Golf Attire Tailoring",
        "Evening Wear",
        "Sport Coat Tailoring",
        "Private Fitting",
      ],
      priceRange: "$$$$",
      sameAs: ["https://www.instagram.com/suarezclothiers/"],
      image: "https://suarezclothiers.com/og-image.jpg",
    },
    {
      "@type": "WebSite",
      "@id": "https://suarezclothiers.com/#website",
      url: "https://suarezclothiers.com",
      name: "Suarez e Hijos",
      description: "Bespoke menswear by private appointment across the United States.",
      publisher: { "@id": "https://suarezclothiers.com/#business" },
      inLanguage: ["en-US", "es-US"],
    },
    {
      "@type": "WebPage",
      "@id": "https://suarezclothiers.com/#webpage",
      url: "https://suarezclothiers.com",
      name: "Suarez e Hijos | Bespoke Menswear",
      isPartOf: { "@id": "https://suarezclothiers.com/#website" },
      about: { "@id": "https://suarezclothiers.com/#business" },
      description:
        "Commission bespoke suits, golf tailoring, fine-dining sport coats, and evening wear by private appointment.",
      inLanguage: "en-US",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Why does Suarez e Hijos only work by private appointment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Bespoke tailoring begins with reading your posture — shoulder pitch, chest prominence, hip tilt. Felix Suarez takes 28 distinct measurements in person, then drafts a paper pattern by hand that exists for one body: yours. We come to your office, residence, or private club in New York, New Jersey, Palm Beach, Chicago, Dallas, or Beverly Hills.",
          },
        },
        {
          "@type": "Question",
          name: "Which US cities does Suarez e Hijos visit for private fittings?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Felix Suarez meets clients weekly across northern New Jersey and Manhattan, and seasonally in Palm Beach, Chicago, Dallas, and Beverly Hills through private trunk shows. Every fitting is private, at your office, club, or residence.",
          },
        },
        {
          "@type": "Question",
          name: "How long does a full bespoke commission take?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Seven weeks from first measurement to final delivery. The process includes three private touchpoints: consultation and 28 posture measurements in week one, basted canvas fitting in week four, and final fitting and delivery in week seven.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between bespoke and made-to-measure?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A bespoke suit starts from a blank sheet of paper — a unique pattern drafted by hand from 28 posture measurements. Made-to-measure adjusts a pre-existing factory block pattern using basic measurements. Bespoke uses floating horsehair canvas hand-basted to cloth; most made-to-measure uses fused interlining. Suarez e Hijos builds only bespoke.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} scroll-smooth`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-huntsman-white text-huntsman-obsidian font-body antialiased">
        {children}
      </body>
    </html>
  );
}

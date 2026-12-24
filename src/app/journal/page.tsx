import { Metadata } from "next";
import JournalIndex from "@/components/JournalIndex";
import { LangProvider } from "@/lib/LangContext";

export const metadata: Metadata = {
  title: "Journal | Suarez Bespoke Clothiers",
  description: "Style guides, cloth education, and craft insights from Suarez Bespoke Clothiers. Expert perspectives on bespoke tailoring, fabric selection, and dressing for life\u2019s finest occasions.",
  openGraph: {
    title: "Journal | Suarez Bespoke Clothiers",
    description: "Style guides, cloth education, and craft insights from Suarez Bespoke Clothiers.",
    type: "website",
  },
};

export default function JournalPage() {
  return (
    <LangProvider>
      <JournalIndex />
    </LangProvider>
  );
}

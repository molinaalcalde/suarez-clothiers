import { LangProvider } from "@/lib/LangContext";
import Hero from "@/components/Hero";
import Wardrobe from "@/components/Wardrobe";
import CraftBanner from "@/components/CraftBanner";
import About from "@/components/About";
import PrivateAppointment from "@/components/PrivateAppointment";
import Locations from "@/components/Locations";
import JournalPreview from "@/components/JournalPreview";
import CommissionForm from "@/components/CommissionForm";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LangProvider>
      <Hero />
      <main>
        <Wardrobe />
        <CraftBanner />
        <PrivateAppointment />
        <About />
        <Locations />
        <JournalPreview />
        <Testimonials />
        <CommissionForm />
        <FAQ />
      </main>
      <Footer />
    </LangProvider>
  );
}

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutAxisSection from "@/components/AboutAxisSection";
import FeaturesSection from "@/components/FeaturesSection";
import ContactSection from "@/components/ContactSection";
import AboutXimenesSection from "@/components/AboutXimenesSection";
import WhatsAppSection from "@/components/WhatsAppSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutAxisSection />
      <FeaturesSection />
      <ContactSection />
      <AboutXimenesSection />
      <WhatsAppSection />
      <Footer />
    </main>
  );
}

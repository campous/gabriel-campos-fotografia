import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { PortfolioSection } from "@/components/PortfolioSection";
import { Featured } from "@/components/Featured";
import { Services } from "@/components/Services";
import { Process } from "@/components/Process";
import { Testimonials } from "@/components/Testimonials";
import { FinalCta } from "@/components/FinalCta";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SiteProtection } from "@/components/SiteProtection";

export default function Home() {
  return (
    <>
      <SiteProtection />
      <Header />
      <main>
        <Hero />
        <About />
        <PortfolioSection />
        <Featured />
        <Services />
        <Process />
        <Testimonials />
        <FinalCta />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
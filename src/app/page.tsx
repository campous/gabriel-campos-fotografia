import { HomeHero } from "@/components/home/HomeHero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <main className="page-enter">
        <HomeHero />
        <SelectedWork />
        <HomeAbout />
        <HomeServices />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}

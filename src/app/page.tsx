import { HomeHero } from "@/components/home/HomeHero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { HomeAbout } from "@/components/home/HomeAbout";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";
import { portfolioCategories } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <main>
        <HomeHero categories={portfolioCategories.map(({ slug, label }) => ({ slug, label }))} />
        <HomeAbout />
        <SelectedWork />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}

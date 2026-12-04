import { HomeHero } from "@/components/home/HomeHero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";
import { portfolioCategories, portfolioImages } from "@/data/portfolio";
import { HorizontalCarousel } from "@/components/home/HorizontalCarousel";

export default function Home() {
  // Get all portfolio images for the horizontal carousel
  const carouselImages = portfolioImages.map((img) => ({
    src: img.src,
    alt: img.alt,
  }));

  return (
    <>
      <main>
        <HomeHero categories={portfolioCategories.map(({ slug, label }) => ({ slug, label }))} />
        <HorizontalCarousel images={carouselImages} />
        <SelectedWork />
        <HomeAbout />
        <HomeServices />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}

import { HeroCarousel } from "@/components/home/HeroCarousel";
import { SelectedWork } from "@/components/home/SelectedWork";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeServices } from "@/components/home/HomeServices";
import { CtaBand } from "@/components/home/CtaBand";
import { Footer } from "@/components/Footer";
import { portfolioCategories, portfolioImages } from "@/data/portfolio";

export default function Home() {
  // Get featured images for the carousel
  const carouselImages = portfolioImages
    .filter((img) => img.featuredOrder && img.featuredOrder <= 4)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0))
    .map((img) => ({
      src: img.src,
      alt: img.alt,
    }));

  // If no featured images, use first image from each category
  const heroImages =
    carouselImages.length > 0
      ? carouselImages
      : portfolioCategories
          .slice(0, 4)
          .map((cat) => cat.cover)
          .filter((cover) => cover !== undefined)
          .map((cover) => ({
            src: cover!.src,
            alt: cover!.alt,
          }));

  return (
    <>
      <main>
        <HeroCarousel
          images={heroImages}
          categories={portfolioCategories.map(({ slug, label }) => ({ slug, label }))}
        />
        <SelectedWork />
        <HomeAbout />
        <HomeServices />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}

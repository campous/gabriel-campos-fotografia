import { featuredImages, featuredById } from "@/data/featured";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";

const COL_CLASS: Record<number, string> = {
  1: "max-md:col-span-1 lg:col-span-1",
  2: "max-md:col-span-2 lg:col-span-2",
};
const ROW_CLASS: Record<number, string> = {
  1: "max-md:row-span-1 lg:row-span-1",
  2: "max-md:row-span-2 lg:row-span-2",
  3: "max-md:row-span-3 lg:row-span-3",
};

function imageSizes(cols: number) {
  return cols === 2
    ? "(max-width: 1023px) 100vw, 50vw"
    : "(max-width: 1023px) 50vw, 25vw";
}

export function Featured() {
  return (
    <section aria-labelledby="featured-heading" className="bg-paper py-24 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.featured.eyebrow}
            headline={site.featured.headline}
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-2 auto-rows-[120px] gap-3 sm:auto-rows-[140px] lg:mt-16 lg:grid-cols-4 lg:auto-rows-[230px] lg:gap-4">
          {featuredImages.map((featured, index) => {
            const image = featuredById(featured.photoId);
            if (!image) return null;
            return (
              <Reveal
                key={featured.photoId}
                delay={(index % 4) * 70}
                className={`${COL_CLASS[featured.cols]} ${ROW_CLASS[featured.rows]}`}
              >
                <div className="flex h-full flex-col">
                  <div className="group relative min-h-0 flex-1 cursor-pointer overflow-hidden bg-bone">
                    <ProtectedImage
                      src={image.src}
                      alt={image.alt}
                      watermark={image.watermark}
                      fill
                      sizes={imageSizes(featured.cols)}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10"
                    />
                  </div>
                  <div className="mt-3 flex items-baseline gap-3">
                    <span className="text-[10px] font-medium tracking-[0.2em] text-ash">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {featured.caption ? (
                      <span className="truncate font-display text-lg italic text-ink">
                        {featured.caption}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
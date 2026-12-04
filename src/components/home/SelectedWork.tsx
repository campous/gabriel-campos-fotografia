import Link from "next/link";
import { featuredImages, featuredById } from "@/data/featured";
import { getCategoryById, getCategoryLabel } from "@/data/portfolio";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { ArrowUpRight } from "@/components/icons";

const layout = [
  "col-span-2 lg:col-span-7 aspect-[4/3]",
  "col-span-1 lg:col-span-5 aspect-[4/5]",
  "col-span-1 lg:col-span-5 aspect-[4/5]",
  "col-span-2 lg:col-span-7 aspect-[4/3]",
];

export function SelectedWork() {
  const items = featuredImages
    .map((item) => featuredById(item.photoId))
    .filter((item): item is NonNullable<typeof item> => Boolean(item))
    .slice(0, layout.length);

  return (
    <section className="bg-bg py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Portfólio"
              headline="Histórias registradas com sensibilidade."
            />
            <Link
              href="/portfolio"
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
            >
              Ver portfólio completo
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-12 lg:gap-4">
          {items.map((image, index) => (
            <Reveal
              key={image.id}
              delay={(index % 2) * 90}
              className={layout[index] ?? layout[0]}
            >
              <Link
                href={`/portfolio/${getCategoryById(image.category)?.slug ?? image.category}`}
                className="group relative block h-full w-full overflow-hidden bg-surface"
              >
                <ProtectedImage
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 50vw, 42vw"
                  className="transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.035]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/80">
                    {getCategoryLabel(image.category)}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

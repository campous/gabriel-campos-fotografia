import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { ArrowUpRight } from "@/components/icons";

export function About() {
  return (
    <section id="sobre" className="bg-paper py-24 lg:py-36">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <figure className="group relative">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 hidden h-full w-full border border-white/15 transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1 sm:block"
              />
              <div className="relative aspect-[3/4] overflow-hidden bg-bone">
                <ProtectedImage
                  src={site.about.image}
                  alt={site.about.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="mt-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-ash">
                <span aria-hidden="true" className="inline-block h-px w-6 bg-white/25" />
                {site.brand.fullName}
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <Eyebrow>{site.about.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-5 max-w-xl font-display text-4xl leading-[1.1] font-medium tracking-[-0.01em] text-ink sm:text-5xl">
                {site.about.headline}
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-7 space-y-5">
                {site.about.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-lg text-base leading-[1.85] text-neutral-400"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={240}>
              <a
                href={site.about.cta.href}
                className="group mt-9 inline-flex items-center gap-2 border-b border-ink/60 pb-1 text-[13px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:border-white hover:text-white"
              >
                {site.about.cta.label}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
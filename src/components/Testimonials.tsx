import { testimonials } from "@/data/testimonials";
import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { QuoteIcon } from "@/components/icons";

export function Testimonials() {
  return (
    <section id="depoimentos" className="bg-cream py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.testimonials.eyebrow}
            headline={site.testimonials.headline}
            align="center"
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-2 lg:gap-6">
          {testimonials.map((testimonial, index) => (
            <Reveal key={index} delay={(index % 2) * 90} className="h-full">
              <li className="flex h-full flex-col bg-paper p-8 lg:p-10">
                <QuoteIcon className="h-7 w-7 text-neutral-300" />
                <blockquote className="relative mt-6 flex-1">
                  {testimonial.placeholder ? (
                    <span
                      aria-hidden="true"
                      className="absolute -top-6 right-0 text-[10px] uppercase tracking-[0.2em] text-neutral-300"
                    >
                      Placeholder
                    </span>
                  ) : null}
                  <p className="font-display text-2xl italic leading-snug text-ink lg:text-[26px]">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                </blockquote>
                <footer className="mt-8 border-t border-neutral-200 pt-5">
                  <p className="text-[13px] font-semibold tracking-wide text-ink">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-ash">
                    {testimonial.service}
                  </p>
                </footer>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
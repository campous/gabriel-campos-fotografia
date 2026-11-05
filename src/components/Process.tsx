import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  return (
    <section id="processo" className="bg-paper py-24 lg:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.process.eyebrow}
            headline={site.process.headline}
          />
        </Reveal>

        <ol className="mt-12 grid gap-y-10 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {site.process.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90}>
              <li className="group border-t border-white/15 pt-7 transition-colors duration-500 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:first:border-l-0 lg:first:pl-0 lg:hover:border-white/40">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl font-light italic text-white/20 transition-colors duration-500 group-hover:text-white/45"
                >
                  {step.number}
                </span>
                <h3 className="mt-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-ink">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-xs text-[15px] leading-[1.75] text-neutral-400">
                  {step.description}
                </p>
              </li>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
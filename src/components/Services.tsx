import { services } from "@/data/services";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { ArrowUpRight } from "@/components/icons";

export function Services() {
  return (
    <section id="servicos" className="bg-cream py-24 lg:py-36">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={site.services.eyebrow}
            headline={site.services.headline}
          />
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={(index % 3) * 90} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-paper transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-white/30">
                <a
                  href={whatsappLink(service.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 flex-col"
                  aria-label={`${service.title} — falar com Gabriel no WhatsApp`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-bone">
                    <ProtectedImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-transparent transition-colors duration-500 group-hover:bg-black/30"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-4 font-display text-4xl italic text-white/85 transition-transform duration-500 ease-out group-hover:-translate-y-1"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <h3 className="font-display text-2xl font-medium tracking-[-0.01em] text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-neutral-400">
                      {service.description}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 self-start border-b border-ink/50 pb-1 text-[12px] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 group-hover:border-white group-hover:text-white">
                      Saiba mais
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
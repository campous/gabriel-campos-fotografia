import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/icons";

const featuredIds = ["casamento", "aniversario-infantil", "ensaio-individual"];
const featured = featuredIds
  .map((id) => services.find((service) => service.id === id))
  .filter((service): service is NonNullable<typeof service> => Boolean(service));

export function HomeServices() {
  return (
    <section className="bg-bg py-20 lg:py-28">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Serviços"
              headline="Como posso registrar o seu momento."
            />
            <Link
              href="/servicos"
              className="group inline-flex shrink-0 items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-white"
            >
              Ver todos os serviços
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 90}>
              <Link
                href={`/servicos#${service.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  />
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-[13px] leading-relaxed text-dim">
                      {service.description}
                    </p>
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors group-hover:border-white/50 group-hover:text-white">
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

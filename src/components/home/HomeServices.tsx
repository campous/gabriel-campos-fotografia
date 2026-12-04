import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowUpRight } from "@/components/icons";

const featuredIds = ["casamento", "aniversarios", "ensaio-individual"];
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
              className="link-line shrink-0 text-[9px] font-medium uppercase tracking-[0.24em] text-white/50 transition-colors hover:text-white"
            >
              Ver todos os serviços
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-5">
          {featured.map((service, index) => (
            <Reveal key={service.id} delay={index * 90} variant="media">
              <Link href={`/servicos#${service.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <span className="absolute left-4 top-4 text-[9px] font-medium uppercase tracking-[0.24em] text-white/55">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4 border-t border-white/[0.08] pt-4">
                  <div>
                    <h3 className="font-display text-[22px] font-medium tracking-[-0.02em] text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-xs text-[12px] leading-relaxed text-white/45">
                      {service.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-white/35 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

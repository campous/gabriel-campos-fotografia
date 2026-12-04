import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Cta } from "@/components/ui/Cta";
import { Eyebrow } from "@/components/ui/Eyebrow";

const principles = [
  {
    title: "Olhar atento",
    text: "Os detalhes que passam rápido são os que mais contam a história.",
  },
  {
    title: "Direção leve",
    text: "Sem poses forçadas. Um acompanhamento próximo, no seu tempo.",
  },
  {
    title: "Entrega cuidada",
    text: "Imagens selecionadas e tratadas para permanecerem por anos.",
  },
];

export function HomeAbout() {
  return (
    <section className="border-y border-line bg-[#0b0b0c] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <ProtectedImage
                  src={site.about.image}
                  alt={site.about.imageAlt}
                  fill
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-dim">
                <span>Gabriel Campos</span>
                <span>Fotógrafo</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Sobre mim</Eyebrow>
              <h2 className="mt-5 font-display text-4xl leading-[1.05] font-medium tracking-[-0.015em] text-ink sm:text-5xl">
                Mais do que registrar,
                <br />
                <span className="italic text-white/70">estar presente.</span>
              </h2>
              <div className="mt-7 space-y-4 text-[15px] leading-relaxed text-muted">
                <p>
                  Cada trabalho começa com uma conversa. Entender o que importa
                  para você é o que permite registrar o dia com naturalidade, sem
                  interromper o que está acontecendo.
                </p>
                <p>
                  O resultado são imagens que carregam a atmosfera do momento —
                  não apenas o que aconteceu, mas como aconteceu.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {principles.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="border-t border-white/10 pt-4">
                    <p className="font-display text-lg text-ink">{item.title}</p>
                    <p className="mt-2 text-[12px] leading-relaxed text-dim">
                      {item.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10">
              <Cta href="/sobre" variant="outline" withArrow>
                Conheça minha história
              </Cta>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

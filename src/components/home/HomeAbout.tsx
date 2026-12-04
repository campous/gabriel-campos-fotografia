import { site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ProtectedImage } from "@/components/ProtectedImage";
import { Parallax } from "@/components/Parallax";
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
    <section className="bg-[#0a0a0a] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5" variant="media">
            <figure className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-surface">
                <Parallax strength={9}>
                  <ProtectedImage
                    src={site.about.image}
                    alt={site.about.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 40vw"
                    className="object-cover object-[50%_35%]"
                  />
                </Parallax>
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[9px] uppercase tracking-[0.24em] text-white/35">
                <span>Gabriel Campos</span>
                <span>Fotógrafo</span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <Eyebrow>Sobre mim</Eyebrow>
              <h2 className="mt-6 font-display text-[clamp(2.4rem,4.8vw,4rem)] leading-[0.98] font-medium tracking-[-0.045em] text-ink">
                Mais do que registrar,
                <br />
                <span className="text-white/35">estar presente.</span>
              </h2>
              <div className="mt-8 space-y-5 text-[14px] leading-[1.9] text-muted">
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

            <div className="mt-11 space-y-0">
              {principles.map((item, index) => (
                <Reveal key={item.title} delay={index * 80}>
                  <div className="flex gap-5 border-t border-white/[0.08] py-5">
                    <span className="pt-1 text-[9px] font-medium tracking-[0.2em] text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-[17px] font-medium tracking-[-0.01em] text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1.5 max-w-sm text-[12px] leading-relaxed text-white/45">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-9">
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

import Link from "next/link";
import Image from "next/image";
import type { Service } from "@/data/services";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { Parallax } from "@/components/Parallax";
import { EdArrow } from "@/components/ui/EdArrow";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/**
 * Um serviço como capítulo de revista. As composições se alternam (foto grande
 * à esquerda, foto deslocada à direita), com até duas fotos menores sobrepostas
 * à principal, e as seções intercalam fundo escuro e claro.
 */
export function ServiceChapter({ service, index }: { service: Service; index: number }) {
  // Composição de cada capítulo, na ordem da página (o resto repete o ciclo).
  const layout = index % 2;
  const light = index % 2 === 1;
  const ink = light ? "text-abyss" : "text-ink";
  const soft = light ? "text-abyss/75" : "text-white/75";
  const href = `/contato?servico=${encodeURIComponent(service.serviceOption)}`;

  const label = (
    <p className={`ed-label ${light ? "text-venice" : "text-rock"}`}>Capítulo {ROMAN[index] ?? index + 1}</p>
  );
  const title = (
    <SplitTitle
      text={service.title}
      italicFrom={1}
      className={`ed-title ed-caps mt-5 text-[clamp(3rem,7.5vw,7rem)] ${ink}`}
    />
  );
  const body = (
    <>
      <p className={`mx-auto mt-7 max-w-sm text-[16px] lg:mx-0 leading-[1.7] ${soft}`}>{service.description}</p>
      <Link href={href} className={`ed-link mt-9 ${ink}`}>
        Pedir orçamento
        <EdArrow />
      </Link>
    </>
  );

  if (service.gallery?.length) {
    const [big, middle, last] = service.gallery;
    return (
      <article id={service.id} className={`scroll-mt-20 py-20 lg:py-32 ${light ? "section-light" : "bg-bg"}`}>
        <Container className="grid grid-cols-12 gap-x-4 gap-y-10 lg:gap-x-6">
          <div className="col-span-12 text-center lg:col-span-5 lg:self-end lg:pb-10 lg:text-left">
            {label}
            {title}
            {body}
          </div>
          {big ? (
            <Reveal variant="media" className="col-span-12 lg:col-span-6 lg:col-start-7">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Parallax strength={8}>
                  <Image src={big.src} alt={big.alt} fill sizes="(max-width: 1023px) 92vw, 45vw" className="object-cover" />
                </Parallax>
              </div>
            </Reveal>
          ) : null}
          {middle ? (
            <Reveal variant="media" delay={120} className="col-span-8 col-start-3 lg:col-span-4 lg:col-start-5 lg:-mt-40">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image src={middle.src} alt={middle.alt} fill sizes="(max-width: 1023px) 48vw, 30vw" className="object-cover" />
              </div>
            </Reveal>
          ) : null}
          {last ? (
            <Reveal variant="media" delay={240} className="col-span-6 mt-16 lg:col-span-3 lg:col-start-8 lg:-mt-48">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={last.src} alt={last.alt} fill sizes="(max-width: 1023px) 48vw, 24vw" className="object-cover" />
              </div>
            </Reveal>
          ) : null}
        </Container>
      </article>
    );
  }

  const imageFirst = layout === 0;
  const details = (service.details ?? []).slice(0, 2);
  // Onde ficam as fotos menores: uma no alto, outra embaixo, do lado oposto.
  const detailSpots = imageFirst
    ? [
        "-top-8 -right-[20%] w-[40%] lg:-right-[12%] lg:top-[8%] lg:w-[36%]",
        "-bottom-12 -left-[20%] w-[42%] lg:-bottom-16 lg:-left-[8%] lg:w-[40%]",
      ]
    : [
        "-top-8 -left-[20%] w-[40%] lg:-left-[22%] lg:top-[10%] lg:w-[38%]",
        "-bottom-12 -right-[20%] w-[42%] lg:bottom-[6%] lg:-right-[6%] lg:w-[40%]",
      ];
  return (
    <article id={service.id} className={`scroll-mt-20 py-20 lg:py-32 ${light ? "section-light" : "bg-bg"}`}>
      <Container className="grid grid-cols-12 items-end gap-x-4 gap-y-12 lg:gap-x-6">
        <div
          className={
            imageFirst
              ? "col-span-12 lg:col-span-6"
              : "col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8 lg:-mb-16"
          }
        >
          <div className={`relative mx-auto w-[72%] sm:w-[60%] lg:w-full ${details.length ? "mb-12 lg:mb-0" : ""}`}>
            <Reveal variant="media">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Parallax strength={8}>
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 90vw, 45vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>
            </Reveal>
            {details.map((photo, detailIndex) => (
              <Reveal
                key={photo.src}
                variant="media"
                delay={250 + detailIndex * 150}
                className={`absolute ${detailSpots[detailIndex] ?? ""}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 1023px) 38vw, 17vw" className="object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div
          className={
            imageFirst
              ? "col-span-12 text-center lg:col-span-5 lg:col-start-8 lg:pb-10 lg:text-left"
              : "col-span-12 text-center lg:order-1 lg:col-span-6 lg:self-start lg:pt-10 lg:text-left"
          }
        >
          {label}
          {title}
          {body}
        </div>
      </Container>
    </article>
  );
}

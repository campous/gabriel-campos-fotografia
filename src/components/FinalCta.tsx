import Image from "next/image";
import { site } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Cta } from "@/components/ui/Cta";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-ink py-28 lg:py-40">
      <Image
        src="https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80"
        alt=""
        fill
        loading="lazy"
        decoding="async"
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(0deg, rgba(14,14,16,0.9) 0%, rgba(14,14,16,0.55) 55%, rgba(14,14,16,0.75) 100%)",
        }}
      />

      <Container className="relative z-10">
        <Reveal className="flex flex-col items-center text-center">
          <h2 className="max-w-2xl font-display text-4xl leading-[1.08] font-medium tracking-[-0.01em] text-white sm:text-5xl lg:text-6xl">
            {site.finalCta.headline}
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-white/70">
            {site.finalCta.support}
          </p>
          <div className="mt-10">
            <Cta
              href={whatsappLink(site.whatsapp.messages.budget)}
              variant="light"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 text-sm"
            >
              {site.finalCta.button}
            </Cta>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";
import { Cta } from "@/components/ui/Cta";

export default function NotFound() {
  return (
    <>
      <main>
        <section className="bg-bg">
          <Container className="flex min-h-[86svh] flex-col justify-center py-24">
            <p className="text-[9px] font-medium uppercase tracking-[0.32em] text-white/35">
              Erro 404
            </p>
            <h1 className="title-enter mt-6 max-w-3xl font-display text-[clamp(3rem,9vw,6.4rem)] leading-[0.9] font-medium tracking-[-0.055em] text-ink">
              Esta página
              <br />
              <span className="text-white/30">não existe.</span>
            </h1>
            <p className="mt-6 max-w-md text-[13px] leading-[1.85] text-muted">
              O endereço pode ter mudado ou a página foi removida. Você pode
              voltar ao início ou explorar o portfólio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Cta href="/" withArrow>
                Voltar ao início
              </Cta>
              <Cta href="/portfolio" variant="outline">
                Ver portfólio
              </Cta>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

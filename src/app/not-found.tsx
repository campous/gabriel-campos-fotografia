import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <>
      <main className="page-enter">
        <section className="bg-bg">
          <Container className="flex min-h-[86svh] flex-col justify-center py-24">
            <p className="text-[10px] font-medium uppercase tracking-[0.32em] text-dim">
              Erro 404
            </p>
            <h1 className="mt-6 max-w-3xl font-display text-[clamp(3rem,9vw,6rem)] leading-[0.92] font-medium tracking-[-0.03em] text-ink">
              Esta página
              <br />
              <span className="italic text-white/55">não existe.</span>
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              O endereço pode ter mudado ou a página foi removida. Você pode
              voltar ao início ou explorar o portfólio.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-neutral-950 transition-colors hover:bg-neutral-200"
              >
                Voltar ao início
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:border-white hover:text-white"
              >
                Ver portfólio
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

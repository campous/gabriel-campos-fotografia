import Link from "next/link";
import type { ReactNode } from "react";
import { SplitTitle } from "@/components/ui/SplitTitle";
import { Container } from "@/components/ui/Container";
import { ArrowLeft } from "@/components/icons";

export function PageHero({
  title,
  description,
  backHref,
  backLabel,
  aside,
  action,
  italicFrom,
}: {
  /** Não é mais exibido; mantido para não quebrar as páginas. */
  eyebrow?: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  aside?: ReactNode;
  /** Link opcional abaixo da descrição. */
  action?: ReactNode;
  /** Palavras a partir deste índice saem em itálico. */
  italicFrom?: number;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-bg">
      <Container className="relative pb-14 pt-28 sm:pb-16 lg:pb-20 lg:pt-40">
        {backHref && backLabel ? (
          <Link
            href={backHref}
            className="group mb-10 inline-flex items-center gap-2 text-[13px] font-medium text-white/40 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            {backLabel}
          </Link>
        ) : null}

        <div className="grid items-end gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <SplitTitle
              as="h1"
              immediate
              text={title}
              italicFrom={italicFrom}
              className="ed-title ed-caps max-w-5xl text-[clamp(3.6rem,11vw,10rem)] text-ink"
            />
          </div>
          <div className="lg:col-span-4">
            {aside}
            {description ? (
              <p className="fade-enter-late max-w-md text-[16px] leading-[1.7] text-white/75">
                {description}
              </p>
            ) : null}
            {action ? <div className="fade-enter-late mt-7">{action}</div> : null}
          </div>
        </div>
      </Container>
    </header>
  );
}

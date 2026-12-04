import Link from "next/link";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";
import { ArrowLeft } from "@/components/icons";

export function PageHero({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
  aside,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
  aside?: ReactNode;
}) {
  return (
    <header className="relative overflow-hidden border-b border-line bg-bg">
      <Container className="relative pb-14 pt-24 sm:pb-16 lg:pb-20 lg:pt-28">
        {backHref && backLabel ? (
          <Link
            href={backHref}
            className="group mb-10 inline-flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.24em] text-white/40 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
            {backLabel}
          </Link>
        ) : null}

        <div className="grid items-end gap-9 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="title-enter mt-7 max-w-4xl font-display text-[clamp(2.9rem,7.2vw,6rem)] leading-[0.9] font-medium tracking-[-0.05em] text-ink">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            {aside}
            {description ? (
              <p className="fade-enter-late max-w-md text-[13px] leading-[1.85] text-muted lg:text-[14px]">
                {description}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </header>
  );
}

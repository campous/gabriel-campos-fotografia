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
      <Container className="relative pb-16 pt-24 sm:pb-20 lg:pb-24 lg:pt-32">
        {backHref && backLabel ? (
          <Link
            href={backHref}
            className="group mb-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-dim transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            {backLabel}
          </Link>
        ) : null}

        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-[clamp(2.8rem,7vw,5.6rem)] leading-[0.94] font-medium tracking-[-0.025em] text-ink">
              {title}
            </h1>
          </div>
          <div className="lg:col-span-4">
            {aside}
            {description ? (
              <p className="max-w-md text-[15px] leading-relaxed text-muted lg:text-[16px]">
                {description}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </header>
  );
}

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-white text-neutral-950 hover:bg-neutral-200 focus-visible:outline-white",
  light:
    "bg-white text-neutral-950 hover:bg-neutral-200 focus-visible:outline-white",
  outline:
    "border border-white/25 text-white hover:border-white hover:bg-white/[0.04] focus-visible:outline-white",
  outlineLight:
    "border border-white/25 text-white hover:border-white hover:bg-white/[0.04] focus-visible:outline-white",
  ghost:
    "text-white/70 hover:text-white focus-visible:outline-white",
};

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  target?: string;
  rel?: string;
};

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 outline-none hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2";

export function Cta({
  href,
  children,
  variant = "primary",
  withArrow = false,
  className = "",
  target,
  rel,
}: CtaProps) {
  const classes = `${base} ${styles[variant]} ${className}`;
  const external =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  const content = (
    <>
      {children}
      {withArrow ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noopener noreferrer" : undefined)}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}

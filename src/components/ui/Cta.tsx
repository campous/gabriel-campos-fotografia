import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "@/components/icons";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "ghost" | "dark" | "outlineDark";

const styles: Record<Variant, string> = {
  primary: "btn-primary",
  light: "btn-primary",
  outline: "btn-outline",
  outlineLight: "btn-outline",
  ghost: "btn-ghost link-line",
  dark: "btn-dark",
  outlineDark: "btn-outline-dark",
};

/** Círculo com a seta que troca de lugar no hover (ver .btn-icon no CSS). */
export function BtnIcon({ external = false }: { external?: boolean }) {
  const Icon = external ? ArrowUpRight : ArrowRight;
  return (
    <span className="btn-icon" aria-hidden="true">
      <Icon className="btn-arrow" />
      <Icon className="btn-arrow btn-arrow-in" />
    </span>
  );
}

type CtaProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  /** Mantido por compatibilidade: todo botão (menos ghost) já leva o círculo com seta. */
  withArrow?: boolean;
  className?: string;
  target?: string;
  rel?: string;
};

export function Cta({
  href,
  children,
  variant = "primary",
  className = "",
  target,
  rel,
}: CtaProps) {
  const ghost = variant === "ghost";
  const classes = `btn ${ghost ? "" : "btn-has-icon"} ${styles[variant]} ${className}`;
  const external =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  const content = (
    <>
      <span>{children}</span>
      {ghost ? null : <BtnIcon external={target === "_blank"} />}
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

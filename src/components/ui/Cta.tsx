import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "ghost";

const styles: Record<Variant, string> = {
  primary: "btn-primary",
  light: "btn-primary",
  outline: "btn-outline",
  outlineLight: "btn-outline",
  ghost: "btn-ghost link-line",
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

export function Cta({
  href,
  children,
  variant = "primary",
  withArrow = false,
  className = "",
  target,
  rel,
}: CtaProps) {
  const classes = `btn group ${styles[variant]} ${className}`;
  const external =
    href.startsWith("http") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("#");

  const content = (
    <>
      {children}
      {withArrow ? (
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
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

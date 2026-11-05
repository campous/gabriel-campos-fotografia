import type { ReactNode } from "react";
import { ArrowRight } from "@/components/icons";

type Variant = "primary" | "light" | "outline" | "outlineLight";

const styles: Record<Variant, string> = {
  primary:
    "bg-white text-neutral-950 hover:bg-neutral-200 focus-visible:outline-white",
  light:
    "bg-white text-neutral-950 hover:bg-neutral-200 focus-visible:outline-white",
  outline:
    "border border-white/30 text-white hover:border-white hover:bg-white/5 focus-visible:outline-white",
  outlineLight:
    "border border-white/30 text-white hover:border-white hover:bg-white/5 focus-visible:outline-white",
};

export function Cta({
  href,
  children,
  variant = "primary",
  withArrow = false,
  className = "",
  target,
  rel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[13px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 outline-none hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${styles[variant]} ${className}`}
    >
      {children}
      {withArrow ? (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
      ) : null}
    </a>
  );
}
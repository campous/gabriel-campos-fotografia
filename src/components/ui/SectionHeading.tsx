import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";

export function SectionHeading({
  eyebrow,
  headline,
  support,
  dark = false,
  align = "left",
  children,
  headlineId,
}: {
  eyebrow: string;
  headline: string;
  support?: string;
  dark?: boolean;
  align?: "left" | "center";
  children?: ReactNode;
  headlineId?: string;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "flex flex-col items-center text-center" : ""}>
      <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
      <h2
        id={headlineId}
        className={`mt-4 max-w-3xl font-display text-4xl leading-[1.08] font-medium tracking-[-0.01em] sm:text-5xl ${
          dark ? "text-white" : "text-ink"
        } ${centered ? "mx-auto" : ""}`}
      >
        {headline}
      </h2>
      {support ? (
        <p
          className={`mt-5 max-w-xl text-base leading-relaxed ${
            dark ? "text-white/70" : "text-ash"
          } ${centered ? "mx-auto" : ""}`}
        >
          {support}
        </p>
      ) : null}
      {children}
    </div>
  );
}
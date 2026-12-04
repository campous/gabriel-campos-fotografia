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
        className={`mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em] ${
          dark ? "text-white" : "text-ink"
        } ${centered ? "mx-auto" : ""}`}
      >
        {headline}
      </h2>
      {support ? (
        <p
          className={`mt-5 max-w-xl text-[13px] leading-[1.85] ${
            dark ? "text-white/60" : "text-muted"
          } ${centered ? "mx-auto" : ""}`}
        >
          {support}
        </p>
      ) : null}
      {children}
    </div>
  );
}

import type { ReactNode } from "react";
import { SplitTitle } from "./SplitTitle";

/**
 * Título de seção editorial: caixa alta serifada, com as últimas palavras em
 * itálico quando `italicFrom` é informado. A prop `eyebrow` continua aceita,
 * mas não é exibida.
 */
export function SectionHeading({
  headline,
  support,
  dark = false,
  align = "left",
  children,
  headlineId,
  italicFrom,
}: {
  eyebrow?: string;
  headline: string;
  support?: string;
  dark?: boolean;
  align?: "left" | "center";
  children?: ReactNode;
  headlineId?: string;
  italicFrom?: number;
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "flex flex-col items-center text-center" : ""}>
      <SplitTitle
        id={headlineId}
        text={headline}
        italicFrom={italicFrom}
        className={`ed-title ed-caps max-w-4xl text-[clamp(3rem,7vw,6.5rem)] ${
          dark ? "text-abyss" : "text-ink"
        } ${centered ? "mx-auto" : ""}`}
      />
      {support ? (
        <p
          className={`mt-6 max-w-xl text-[16px] leading-[1.7] ${
            dark ? "text-abyss/75" : "text-white/70"
          } ${centered ? "mx-auto" : ""}`}
        >
          {support}
        </p>
      ) : null}
      {children}
    </div>
  );
}

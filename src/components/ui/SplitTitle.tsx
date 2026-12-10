"use client";

import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Título que entra palavra por palavra, cada uma subindo de dentro de uma máscara,
 * quando chega à tela. O texto completo continua acessível para leitores de tela.
 */
export function SplitTitle({
  as = "h2",
  text,
  className = "",
  id,
  immediate = false,
  italicFrom,
}: {
  as?: "h1" | "h2" | "h3";
  text: string;
  className?: string;
  id?: string;
  /** Anima já ao carregar (títulos do topo da página). */
  immediate?: boolean;
  /** A partir desta palavra, o título passa para itálico (caixa alta + itálico). */
  italicFrom?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (immediate || typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [immediate]);

  const words = text.split(" ");

  const Tag = as;

  return (
    <Tag
      ref={ref}
      id={id}
      aria-label={text}
      className={`split-title ${visible ? "is-visible" : ""} ${className}`}
    >
      {words.map((word, index) => (
        <Fragment key={index}>
          <span
            aria-hidden="true"
            className={`split-word ${italicFrom !== undefined && index >= italicFrom ? "ed-italic" : ""}`}
          >
            <span className="split-inner" style={{ "--i": index } as CSSProperties}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}

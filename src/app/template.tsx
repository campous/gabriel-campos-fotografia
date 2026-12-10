"use client";

import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";

declare global {
  interface Window {
    __gcNavigated?: boolean;
  }
}

/**
 * Transição entre páginas: uma cortina azul-profunda que sobe e revela a página
 * nova, como a virada de página de uma revista. Só aparece em navegações
 * internas; o primeiro carregamento entra direto, sem atrasar a primeira foto.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [withCurtain] = useState(() => typeof window !== "undefined" && window.__gcNavigated === true);

  useEffect(() => {
    window.__gcNavigated = true;
  }, []);

  return (
    <>
      {withCurtain ? (
        <div aria-hidden="true" className="page-curtain">
          <BrandLogo className="page-curtain-name" />
        </div>
      ) : null}
      <div className={withCurtain ? "page-transition page-after-curtain" : "page-transition"}>{children}</div>
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Rolagem suave com inércia (Lenis), sincronizada com o GSAP/ScrollTrigger
 * para o parallax acompanhar sem tremer. No toque do celular a rolagem continua
 * nativa. Quem pede menos movimento no sistema fica com a rolagem normal.
 * Também desenha uma linha fina no topo que mostra quanto da página já foi lida.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const setProgress = (progress: number) => {
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const nativeProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    if (reduce) {
      nativeProgress();
      window.addEventListener("scroll", nativeProgress, { passive: true });
      return () => window.removeEventListener("scroll", nativeProgress);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 0.95,
      anchors: true,
      autoRaf: false,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (instance: Lenis) => {
      ScrollTrigger.update();
      setProgress(instance.progress || 0);
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Menu e lightbox travam o body com overflow: hidden; a rolagem suave pausa junto.
    const observer = new MutationObserver(() => {
      if (document.body.style.overflow === "hidden") lenis.stop();
      else lenis.start();
    });
    observer.observe(document.body, { attributes: true, attributeFilter: ["style"] });

    return () => {
      observer.disconnect();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Página nova começa no topo, sem "deslizar" desde a posição anterior.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
  }, [pathname]);

  return <div ref={barRef} aria-hidden="true" className="scroll-progress" />;
}

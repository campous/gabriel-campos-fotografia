"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { imageManifest } from "@/lib/image-manifest";
import { Reveal } from "@/components/ui/Reveal";
import { EdWords } from "@/components/ui/EdWords";

type Category = {
  slug: string;
  label: string;
  description: string;
  count: number;
  cover: { src: string; alt: string } | null;
};

function size(src: string) {
  const entry = imageManifest[src];
  return { width: entry?.width ?? 1600, height: entry?.height ?? 2000 };
}

/**
 * Índice de categorias. No desktop, os nomes formam uma lista grande à esquerda
 * e a capa da categoria sob o mouse aparece à direita. No celular, cada categoria
 * mostra a própria capa na proporção original, com larguras alternadas.
 */
export function PortfolioIndex({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop */}
      <div className="hidden gap-16 lg:grid lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {categories.map((category, index) => (
            <li key={category.slug} className="border-t border-white/15 last:border-b">
              <Link
                href={`/portfolio/${category.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className="index-row group flex items-baseline justify-between gap-8 py-7"
                data-active={active === index}
              >
                <span className="index-name ed-title text-[clamp(3.2rem,6.2vw,6.4rem)]">
                  <EdWords text={category.label} />
                </span>
                <span className="ed-label shrink-0 text-white/50">
                  {category.count} {category.count === 1 ? "foto" : "fotos"}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-5">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-surface">
              {categories.map((category, index) =>
                category.cover ? (
                  <Image
                    key={category.slug}
                    src={category.cover.src}
                    alt={index === active ? category.cover.alt : ""}
                    fill
                    sizes="40vw"
                    priority={index === 0}
                    className="index-cover object-cover"
                    data-active={index === active}
                  />
                ) : null
              )}
            </div>
            <p key={active} className="index-caption mt-4 max-w-sm text-[15px] leading-relaxed text-white/70">
              {categories[active]?.description}
            </p>
          </div>
        </div>
      </div>

      {/* Celular e tablet */}
      <div className="flex flex-col gap-16 lg:hidden">
        {categories.map((category, index) => {
          const narrow = index % 2 === 1;
          return (
            <Link
              key={category.slug}
              href={`/portfolio/${category.slug}`}
              className={`block ${narrow ? "w-[82%] self-end" : "w-full"}`}
            >
              {category.cover ? (
                <Reveal variant="media">
                  <Image
                    src={category.cover.src}
                    alt={category.cover.alt}
                    {...size(category.cover.src)}
                    sizes="(max-width: 1023px) 90vw, 1px"
                    className="h-auto max-h-[70svh] w-full object-cover"
                  />
                </Reveal>
              ) : null}
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h2 className="ed-title text-[clamp(2.6rem,11vw,3.6rem)] text-ink">
                  <EdWords text={category.label} />
                </h2>
                <span className="text-[14px] text-white/50">
                  {category.count} {category.count === 1 ? "foto" : "fotos"}
                </span>
              </div>
              <p className="mt-2 max-w-md text-[15px] leading-relaxed text-white/65">
                {category.description}
              </p>
            </Link>
          );
        })}
      </div>
    </>
  );
}

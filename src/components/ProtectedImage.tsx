"use client";

import Image, { type ImageProps } from "next/image";
import { watermarkStyle } from "@/lib/watermark";

type ProtectedImageProps = Omit<ImageProps, "onDragStart" | "draggable"> & {
  watermark?: boolean;
  fit?: "cover" | "contain";
};

export function ProtectedImage({
  watermark = false,
  fit = "cover",
  alt,
  className = "",
  ...props
}: ProtectedImageProps) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <Image
        alt={alt}
        draggable={false}
        onContextMenu={(event) => event.preventDefault()}
        onDragStart={(event) => event.preventDefault()}
        className={`h-full w-full ${fit === "contain" ? "object-contain" : "object-cover"} ${className}`}
        {...props}
      />
      {watermark ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.16]"
          style={watermarkStyle}
        />
      ) : null}
    </div>
  );
}
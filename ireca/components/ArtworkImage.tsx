"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useLightbox } from "./Lightbox";
import { getPieceDetailsBySrc } from "@/data/exhibitionPieces";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  fill?: boolean;
  className?: string;
  sizes?: string;
  quality?: number;
  priority?: boolean;
  style?: CSSProperties;
  offsetX?: number;
  offsetY?: number;
  /** Año, técnica y medidas — si se indican, se muestran junto al título en el modo zoom.
   *  Si no se pasa ninguno, se toman de la pieza de exhibitionPieces.ts a la que pertenece la foto. */
  year?: number;
  medium?: string;
  dimensions?: string;
};

export default function ArtworkImage({ src, alt, width, height, fill, className, sizes, quality, priority, style, offsetX, offsetY, year, medium, dimensions }: Props) {
  const { open } = useLightbox();
  const details =
    year === undefined && medium === undefined && dimensions === undefined
      ? getPieceDetailsBySrc(src)
      : { year, medium, dimensions };
  const objectPosition = offsetX !== undefined || offsetY !== undefined ? `${offsetX ?? 50}% ${offsetY ?? 50}%` : undefined;

  return (
    <button
      type="button"
      onClick={() => open({ src, alt, width, height, ...details })}
      className="group relative block w-full h-full cursor-pointer overflow-hidden text-left"
      aria-label={`Ver «${alt}» en grande`}
    >
      {fill ? (
        <Image src={src} alt={alt} fill sizes={sizes} quality={quality} priority={priority} className={className ?? "object-cover"} style={{ ...style, objectPosition }} />
      ) : (
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} quality={quality} priority={priority} className={className ?? "w-full h-auto"} style={{ ...style, objectPosition }} />
      )}
      <span className="absolute inset-0 bg-[#001D2F]/0 group-hover:bg-[#001D2F]/40 transition-colors pointer-events-none" />
      <span className="absolute inset-0 flex items-center justify-center px-4 text-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <span className="text-white text-lg font-medium">{alt}</span>
      </span>
    </button>
  );
}

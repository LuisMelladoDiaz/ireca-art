import { getImageProps } from "next/image";
import type { CSSProperties } from "react";

// Desplazamiento vertical de la imagen en pantallas anchas (lg+: portátil/monitor).
// 50% = centrado. Menos de 50% sube el encuadre, más de 50% lo baja.
const HERO_DESKTOP_OFFSET_Y = "10%";

const heroCommon = {
  alt: "",
  fill: true,
  sizes: "100vw",
  fetchPriority: "high" as const,
  loading: "eager" as const,
};

const { props: { srcSet: heroDesktop } } = getImageProps({ ...heroCommon, src: "/images/Hero.png" });
const { props: heroMobile } = getImageProps({ ...heroCommon, src: "/images/Hero.PNG" });

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen">
      {/* Una sola imagen con <picture>: el navegador descarga solo la versión que toca
          (móvil/tablet o portátil/monitor), en lugar de precargar las dos. */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={heroDesktop} sizes="100vw" />
        <img
          {...heroMobile}
          alt="Imagen de fondo de la sección principal"
          className="object-cover object-center lg:object-[center_var(--hero-offset-y)]"
          style={{ ...heroMobile.style, "--hero-offset-y": HERO_DESKTOP_OFFSET_Y } as CSSProperties}
        />
      </picture>

      {/* Degradado inferior, para legibilidad del texto sobre la imagen */}
      <div className="absolute inset-x-0 bottom-0 h-52 lg:h-72 bg-linear-to-t from-[#001D2F]/55 lg:from-[#FFF9F2]/70 to-transparent pointer-events-none" />

      {/* Texto:
            móvil/tablet → centrado, fondo de pantalla, texto claro
            portátil/monitor → derecha, esquina inferior derecha, texto oscuro */}
      <div className="absolute bottom-15 left-6 right-6 text-center lg:left-auto lg:right-14 lg:bottom-14 lg:text-right">
        <h1
          className="leading-none text-[#FFF9F2] [text-shadow:0_2px_16px_rgba(0,29,47,0.5),0_1px_4px_rgba(0,29,47,0.85)] lg:text-[#001D2F] lg:[text-shadow:none]"
          style={{
            fontFamily: "var(--font-belleza)",
            fontSize: "clamp(4rem, 14vw, 11rem)",
          }}
        >
          ireca
        </h1>
        <p
          className="mt-1 tracking-widest uppercase text-[#FFF9F2] [text-shadow:0_2px_12px_rgba(0,29,47,0.5),0_1px_3px_rgba(0,29,47,0.85)] lg:text-[#001D2F] lg:[text-shadow:none]"
          style={{
            fontFamily: "var(--font-barlow)",
            fontSize: "clamp(0.85rem, 4vw, 5rem)",
            fontWeight: 500,
          }}
        >
          Artista Visual
        </p>
      </div>
    </section>
  );
}

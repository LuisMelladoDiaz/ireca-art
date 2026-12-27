import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
    // Las obras no cambian a menudo: se guarda la versión optimizada 31 días en vez de 4 h,
    // así no hay que volver a procesar los originales (muy pesados) con tanta frecuencia.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;

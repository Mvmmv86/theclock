import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Export estático para hospedagem sem Node.js
  output: "export",

  // Otimização de imagens (usar unoptimized para export estático)
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 720, 1440, 1920, 2440],
  },

  // Trailing slash para melhor compatibilidade com hospedagem estática
  trailingSlash: true,
};

export default nextConfig;

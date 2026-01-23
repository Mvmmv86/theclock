import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Otimização de imagens
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [375, 720, 1440, 1920, 2440],
  },
};

export default nextConfig;

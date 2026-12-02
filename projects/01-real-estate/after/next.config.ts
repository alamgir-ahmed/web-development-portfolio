import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve modern image formats from the local /public/images folder.
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
};

export default nextConfig;

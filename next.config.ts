import type { NextConfig } from "next";
import { Playfair_Display, Inter, DM_Sans } from "next/font/google";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;

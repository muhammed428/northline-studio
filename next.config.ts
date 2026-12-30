import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    // All imagery is self-hosted under /public/images — no remote loaders needed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

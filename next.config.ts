import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // One format, one quality and a short list of widths keep the number of optimised
    // copies Vercel generates and caches per photograph low. Every width dropped from the
    // defaults falls through to the next larger one, so no photograph is served smaller.
    formats: ["image/webp"],
    qualities: [75],
    deviceSizes: [640, 828, 1080, 1440, 1920, 2560],
    imageSizes: [64, 128, 256, 384],
    // imports are content-hashed, so a cached copy never goes stale
    minimumCacheTTL: 31536000,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

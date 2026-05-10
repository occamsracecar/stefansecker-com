import type { NextConfig } from "next";

/**
 * Next.js configuration including remote image patterns for migrated Squarespace assets.
 */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.squarespace-cdn.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

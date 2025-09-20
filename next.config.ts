import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
    // Optional: allow local images from `public/` folder (default)
    // You don't need to specify `localhost` unless using it with a URL
  },
};

export default nextConfig;

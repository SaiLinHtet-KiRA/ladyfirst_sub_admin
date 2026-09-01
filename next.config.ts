import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-edf92168c0f34d4f898c37416881f07f.r2.dev",
      },
    ],
  },
};

export default nextConfig;

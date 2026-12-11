
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components feature enable kar rahe hain
  cacheComponents: true,

  // Images ke liye allowed external host
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dummyjson.com",
        pathname: "/icon/**",
      },
    ],
  },
};

export default nextConfig;

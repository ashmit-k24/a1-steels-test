import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "webominds.xyz",
      },
      {
        protocol: "https",
        hostname: "cms.a1steels.com",
      },
    ],
  },
};

export default nextConfig;

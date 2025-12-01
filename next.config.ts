import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // output: "standalone",
  htmlLimitedBots: /.*/,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "webominds.xyz",
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // images: {
  //   domains: ["webominds.xyz"],
  // },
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

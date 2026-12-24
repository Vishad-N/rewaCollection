import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Product photos rarely change: cache optimised variants for 31 days.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;

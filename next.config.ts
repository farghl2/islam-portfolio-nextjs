import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // E-commerce got its own page; fintech moved under marketplaces.
      { source: "/:locale(en|ar)/services/fintech-commerce", destination: "/:locale/services/ecommerce", permanent: true },
    ];
  },
};

export default nextConfig;

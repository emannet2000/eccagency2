import type { NextConfig } from "next";
import { ALIASES } from "./lib/routes";

const nextConfig: NextConfig = {
  output: "standalone",
  serverExternalPackages: ["better-sqlite3"],
  poweredByHeader: false,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  async redirects() {
    return Object.entries(ALIASES)
      .filter(([source, destination]) => source !== destination)
      .map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      }));
  },
};

export default nextConfig;

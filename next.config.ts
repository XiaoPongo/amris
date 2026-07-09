import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep `standalone` for the sandbox dev/preview server.
  // For static GitHub Pages hosting, switch this to `output: "export"`
  // and run `bun run build:static` (see package.json).
  output: "standalone",
  images: {
    // Required for static export compatibility (GitHub Pages).
    unoptimized: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  allowedDevOrigins: ["*.space-z.ai"],
};

export default nextConfig;

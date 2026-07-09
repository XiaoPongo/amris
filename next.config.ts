import type { NextConfig } from "next";

/**
 * Amri's — Next.js config for STATIC GitHub Pages hosting.
 *
 * This config exports a fully static site (no server needed) to the `out/` directory.
 * The GitHub Actions workflow in `.github/workflows/deploy.yml` builds and deploys it.
 *
 * basePath: automatically set by the GitHub Actions workflow based on the repo name.
 *   - If your repo is named `username.github.io`  → site lives at  https://username.github.io/         (basePath = "")
 *   - If your repo is named `amris` (or anything) → site lives at  https://username.github.io/amris/    (basePath = "/amris")
 *
 * For local testing of the static build with a basePath, run:
 *   BASE_PATH=/amris bun run build:static && npx serve out
 */

const basePath = process.env.BASE_PATH || "";

const nextConfig: NextConfig = {
  // Static HTML export — generates `out/` folder ready for GitHub Pages
  output: "export",

  // Images must be unoptimized for static export (no Next.js Image Optimization server)
  images: {
    unoptimized: true,
  },

  // Add basePath so asset URLs work when hosted in a subdirectory
  basePath: basePath,
  assetPrefix: basePath,

  // Trailing slashes for cleaner GitHub Pages URLs
  trailingSlash: true,

  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;

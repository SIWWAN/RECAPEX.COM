import type { NextConfig } from "next";

// Set when building for GitHub Pages (see .github/workflows/deploy-pages.yml).
// Project pages are served from https://<user>.github.io/<repo>/, so assets
// and routes need that subpath baked in. A custom-domain deploy would serve
// from the root instead and shouldn't set this.
const isGhPages = process.env.GITHUB_PAGES === "true";
const repoName = "RECAPEX.COM";
const basePath = isGhPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  basePath,
  assetPrefix: basePath,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;

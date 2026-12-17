import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Browser-only app: build plain static files into out/ and serve them from Cloudflare (wrangler.jsonc).
  // cacheComponents and partialPrefetching are not supported with static export (Next 16 static-exports guide).
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

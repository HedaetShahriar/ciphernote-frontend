import type { NextConfig } from "next";

const localApiOrigin = "http://localhost:5000";
const configuredApiOrigin = process.env.API_PROXY_TARGET?.trim();
const apiOrigin =
  configuredApiOrigin || (process.env.VERCEL ? "" : localApiOrigin);

if (!apiOrigin) {
  throw new Error(
    "API_PROXY_TARGET must be set to the public backend URL for Vercel deployments.",
  );
}

const apiUrl = new URL(apiOrigin);

if (!["http:", "https:"].includes(apiUrl.protocol)) {
  throw new Error("API_PROXY_TARGET must be an HTTP or HTTPS URL.");
}

if (process.env.VERCEL && apiUrl.protocol !== "https:") {
  throw new Error("API_PROXY_TARGET must use HTTPS on Vercel.");
}

const normalizedApiOrigin = apiOrigin.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*",
        destination: `${normalizedApiOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;

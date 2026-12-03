import type { NextConfig } from "next";
import { site } from "./content/site";

const isPlaceholder = (value: string) => value.startsWith("{{");

/**
 * One canonical host. When the real host is set in content/site.ts, the other
 * variant (www or apex) 301-redirects to it. Vercel's domain settings must match.
 */
function canonicalHostRedirects() {
  const host = site.canonicalHost;
  if (isPlaceholder(host) || host.includes("localhost")) return [];
  const otherHost = host.startsWith("www.") ? host.slice(4) : `www.${host}`;
  return [
    {
      source: "/:path*",
      has: [{ type: "host" as const, value: otherHost.replace(/\./g, "\\.") }],
      destination: `https://${host}/:path*`,
      permanent: true,
    },
  ];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1920, 2400],
    imageSizes: [64, 128, 256, 384],
    qualities: [70, 75, 80],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return canonicalHostRedirects();
  },
};

export default nextConfig;

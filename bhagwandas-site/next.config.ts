import type { NextConfig } from "next";

const isCloudflarePages = process.env.CF_PAGES === "1";

const nextConfig: NextConfig = {
  output: isCloudflarePages ? "export" : undefined,
  images: {
    ...(isCloudflarePages ? { loader: "custom" as const, loaderFile: "./src/lib/cloudflare-image-loader.ts" } : {}),
    deviceSizes: [360, 640, 960, 1280, 1600],
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" }],
  },
  reactCompiler: true,
  turbopack: { root: __dirname },
};

export default nextConfig;

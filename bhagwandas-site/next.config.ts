import type { NextConfig } from "next";

const isCloudflarePages = process.env.CF_PAGES === "1";

const nextConfig: NextConfig = {
  output: isCloudflarePages ? "export" : undefined,
  images: { unoptimized: isCloudflarePages },
  reactCompiler: true,
  turbopack: { root: __dirname },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/code_projects/mathpath-to-ai",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;

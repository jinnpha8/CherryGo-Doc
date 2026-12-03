import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optional: a separate build folder (e.g. NEXT_DIST_DIR=.next-dev) lets a second dev server run side by side.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Without this, a lockfile in a parent folder makes the dev server watch
  // that whole folder.
  turbopack: {
    root: __dirname,
  },
  // The dev badge covers the mobile call bar.
  devIndicators: false,
  // To open the dev server from a phone: DEV_ORIGINS=<this computer's IP> npm run dev
  allowedDevOrigins: process.env.DEV_ORIGINS?.split(","),
};

export default nextConfig;

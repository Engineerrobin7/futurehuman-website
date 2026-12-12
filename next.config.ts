import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  turbopack: {
    // The workspace lives under the user home directory, so automatic root
    // detection sees C:\Users\ROBIN and ignores package-lock.json. Set it to
    // the actual project directory to keep module resolution local.
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

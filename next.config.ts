import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build the whole site as plain HTML, CSS, and JS files in the `out` folder.
  // No server is needed, so it can be hosted for free.
  output: "export",

  // Save pages as /about/index.html so links work on any static host.
  trailingSlash: true,

  // Static sites cannot resize images on the fly, so serve them as they are.
  images: { unoptimized: true },

  // Lets us show one shared 404 page for both languages.
  experimental: { globalNotFound: true },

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

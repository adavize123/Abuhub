/**
 * Next.js Configuration
 * Handles Next.js build and runtime configuration
 */

import path from 'path';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  // Static export: `next build` writes plain HTML/JS/CSS to out/, which
  // Firebase Hosting serves on the free Spark plan (no server needed).
  output: 'export',
  images: {
    // No image-optimization server in a static export
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
    ],
  },
  // No `env` block needed: Next.js already auto-inlines any NEXT_PUBLIC_*
  // variable from .env.local/.env.production — an explicit block here
  // previously shadowed that with its own `||` fallback, which silently
  // overrode an intentionally-empty production value back to localhost.
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(process.cwd());
    return config;
  },
};

export default nextConfig;

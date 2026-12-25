import type { NextConfig } from "next";

// Static export: the current host is Apache + PHP 8.1, so the site is exported to
// plain HTML/CSS/JS (out/) and the inquiry forms post to a small PHP handler.
// Vercel cannot run PHP, so builds there point the forms at api/inquiry.ts instead.
const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT || (process.env.VERCEL ? "/api/inquiry/" : "/api/inquiry.php");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  env: { NEXT_PUBLIC_FORM_ENDPOINT: formEndpoint },
};

export default nextConfig;

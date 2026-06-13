import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Logo lockups are SVG; we render them with <img>, but allow next/image to serve SVG too.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
  },
};

export default nextConfig;

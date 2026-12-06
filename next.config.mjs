/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // Source files are reachable as assets, but HTML aliases are not index targets.
    return [{ source: "/digency-studio/:page(index|about|services|work|gohighlevel|gohighlevel-followups|gohighlevel-buyers-guide|privacy).html", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/digency-studio/index.html" },
        { source: "/about", destination: "/digency-studio/about.html" },
        { source: "/services", destination: "/digency-studio/services.html" },
        { source: "/work", destination: "/digency-studio/work.html" },
        { source: "/services/gohighlevel-crm-automation", destination: "/digency-studio/gohighlevel.html" },
        { source: "/blog/gohighlevel-stop-follow-ups", destination: "/digency-studio/gohighlevel-followups.html" },
        { source: "/blog/what-is-gohighlevel", destination: "/digency-studio/gohighlevel-buyers-guide.html" },
        { source: "/privacy", destination: "/digency-studio/privacy.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.simpleicons.org" },
      { protocol: "https", hostname: "ui-avatars.com" },
      { protocol: "https", hostname: "i.postimg.cc" },
    ],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512, 1024],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;

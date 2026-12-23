import type { NextConfig } from "next";

// Keep the voice intro and videos in the visitor’s browser for a day, so a return
// visit doesn’t have to check them again.
const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  // One address for search engines: the bare domain moves to www for good.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "sayantan.site" }],
        destination: "https://www.sayantan.site/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      { source: "/voice/:file*", headers: cache },
      { source: "/media/:file*", headers: cache },
    ];
  },
};

export default nextConfig;

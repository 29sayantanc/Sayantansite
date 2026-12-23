import type { NextConfig } from "next";

// Keep the voice intro and videos in the visitor’s browser for a day, so a return
// visit doesn’t have to check them again.
const cache = [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }];

const nextConfig: NextConfig = {
  async headers() {
    return [
      { source: "/voice/:file*", headers: cache },
      { source: "/media/:file*", headers: cache },
    ];
  },
};

export default nextConfig;

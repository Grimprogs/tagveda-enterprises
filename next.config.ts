import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.tagveda.com",
          },
        ],
        destination: "https://tagveda.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

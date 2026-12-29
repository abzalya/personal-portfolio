import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/coding", destination: "/cv", permanent: true },
      { source: "/photography", destination: "/photographs", permanent: true },
      { source: "/photography/contact", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;

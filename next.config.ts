import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Merged guides: the older, better-ranking address keeps the combined content.
  async redirects() {
    return [
      { source: "/blog/parents-b1-b2-visa-interview-guide", destination: "/blog/b1-b2-visa-interview-questions-for-parents", permanent: true },
      { source: "/blog/f1-visa-who-is-paying-for-your-studies", destination: "/blog/f1-visa-interview-who-will-pay", permanent: true },
    ];
  },
};

export default nextConfig;

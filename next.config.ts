import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old links (YellowPages, MapQuest) point at /contact.
  async redirects() {
    return [{ source: "/contact", destination: "/#visit", permanent: true }]
  },
  // output: 'export',
  // images: {
  //   unoptimized: true,
  // },
};

export default nextConfig;

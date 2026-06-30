import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },    
  allowedDevOrigins: ['192.168.100.26'],
};

export default nextConfig;

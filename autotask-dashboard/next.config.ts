import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow images from Google Places API (profile photos in reviews)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // Google reviewer profile photos
      },
    ],
  },
};

export default nextConfig;

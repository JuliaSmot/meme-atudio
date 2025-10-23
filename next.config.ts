import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.imgflip.com", // contoh: untuk gambar dari imgflip
      },
      {
        protocol: "https",
        hostname: "api.memegen.link", // tambahan: sumber meme populer
      },
      {
        protocol: "https",
        hostname: "pbs.twimg.com", // tambahan: kalau mau ambil dari Twitter
      },
    ],
  },
};

export default nextConfig;

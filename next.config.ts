import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Foto segnaposto da Unsplash: da sostituire con le foto dei progetti in /public
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com", pathname: "/**" }],
    // 85 per la foto dell'hero a tutto schermo, 75 per le altre
    qualities: [75, 85],
  },
};

export default nextConfig;

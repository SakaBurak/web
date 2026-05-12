import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "KALE Security",
    short_name: "KaleSec",
    description: "Secure Today. Defend Tomorrow.",
    start_url: "/tr",
    background_color: "#000000",
    theme_color: "#000000",
    display: "standalone",
    icons: [
      { src: "/images/brand/logo-32.png", sizes: "32x32", type: "image/png" },
      { src: "/images/brand/logo-64.png", sizes: "64x64", type: "image/png" },
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}

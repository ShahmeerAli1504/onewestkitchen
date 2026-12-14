import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "One West Kitchen — Downtown Reno",
    short_name: "One West Kitchen",
    description: "American comfort food and Peruvian-inspired specialties in downtown Reno. Five-Star Flavor. Packed To Go.",
    start_url: "/",
    display: "standalone",
    background_color: "#141414",
    theme_color: "#141414",
    categories: ["food", "lifestyle"],
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      { src: "/branding/logo-square.png", sizes: "512x512", type: "image/png", purpose: "any" },
    ],
  };
}

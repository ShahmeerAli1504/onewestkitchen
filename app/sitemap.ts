import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { gallery, menu } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (p: string) => `${siteUrl}${p}`;
  const galleryImages = gallery.filter((g) => g.type !== "video").map((g) => abs(g.src));
  const menuImages = [...new Set(menu.items.filter((i) => i.image).map((i) => abs(i.image!)))];

  return [
    { url: `${siteUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: [abs("/og.jpg")] },
    { url: `${siteUrl}/menu`, lastModified: now, changeFrequency: "weekly", priority: 0.9, images: menuImages },
    { url: `${siteUrl}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8, images: [abs("/gallery/storefront-night.webp")] },
    { url: `${siteUrl}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7, images: [abs("/gallery/chef-walter.webp")] },
    { url: `${siteUrl}/gallery`, lastModified: now, changeFrequency: "monthly", priority: 0.6, images: galleryImages },
    { url: `${siteUrl}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/accessibility`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}

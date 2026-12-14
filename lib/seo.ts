import type { Metadata } from "next";
import { siteUrl } from "./site";

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string; width?: number; height?: number };
};

const DEFAULT_IMAGE = { url: "/og.jpg", width: 1200, height: 630, alt: "One West Kitchen beef saltado in downtown Reno" };

/** Per-page metadata with its own canonical URL, Open Graph and Twitter card. */
export function pageMeta({ title, description, path, image }: PageMeta): Metadata {
  const img = image ? { width: 1200, height: 630, ...image } : DEFAULT_IMAGE;
  const url = `${siteUrl}${path === "/" ? "/" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "One West Kitchen",
      locale: "en_US",
      url,
      title: `${title} | One West Kitchen Reno`,
      description,
      images: [img],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | One West Kitchen Reno`,
      description,
      images: [img.url],
    },
  };
}

import type { Metadata } from "next";
import FoodGallery from "@/components/FoodGallery";
import PageHero from "@/components/PageHero";
import { restaurant } from "@/lib/data";
import JsonLd from "@/components/JsonLd";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

export const metadata: Metadata = pageMeta({
  title: "Gallery — Food, Kitchen & Storefront",
  description: "Photos and videos from One West Kitchen in downtown Reno: beef saltado, umami bowls, burgers, Wally's sando, pasta, fajitas and what's cooking on the line.",
  path: "/gallery",
});

const crumbs = <JsonLd data={breadcrumbSchema([{ name: "Gallery", path: "/gallery" }])} />;

export default function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Straight from" accent="the kitchen." sub={`Real food, real kitchen, real Reno. Follow ${restaurant.links.instagramHandle} for what's cooking this week.`} />
      <div className="-mt-20">
        <FoodGallery showHeading={false} showFilters />
      </div>
      {crumbs}
    </>
  );
}

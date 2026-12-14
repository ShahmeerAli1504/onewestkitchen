import type { Metadata } from "next";
import LocationHours from "@/components/LocationHours";
import PageHero from "@/components/PageHero";
import LargeOrderForm from "@/components/LargeOrderForm";
import JsonLd from "@/components/JsonLd";
import FAQ from "@/components/FAQ";
import { restaurant } from "@/lib/data";
import { groupHours } from "@/lib/business-hours";
import { pageMeta } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/structured-data";

const hoursText = groupHours(restaurant.hours)
  .filter((g) => g.text !== "Closed")
  .map((g) => `${g.days} ${g.text}`)
  .join(", ");

export const metadata: Metadata = pageMeta({
  title: "Visit Us — Hours, Location & Pickup",
  description: `One West Kitchen is at ${restaurant.address.street}, Reno, NV ${restaurant.address.postalCode} in the Riverwalk District. Open ${hoursText}. Walk-up, takeout, dine-in, pickup and catering.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Visit Us" title="Downtown" accent="Reno, NV." image="/gallery/storefront-night.webp" />
      <LocationHours />
      <LargeOrderForm />
      <FAQ />
      <JsonLd data={breadcrumbSchema([{ name: "Visit Us", path: "/contact" }])} />
      <section className="container-x pb-28 text-center">
        <p className="text-offwhite/70">
          Questions? Email{" "}
          <a href={`mailto:${restaurant.email}`} className="font-bold text-gold hover:underline">
            {restaurant.email}
          </a>
          {restaurant.phoneVerified && (
            <>
              {" "}or call{" "}
              <a href={`tel:${restaurant.phoneE164}`} className="font-bold text-gold hover:underline">
                {restaurant.phone}
              </a>
            </>
          )}
          .
        </p>
      </section>
    </>
  );
}

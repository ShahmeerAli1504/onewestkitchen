import { fullAddress, menu, restaurant } from "@/lib/data";
import { groupHours } from "@/lib/business-hours";
import { faqs } from "@/lib/faq";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** /llms.txt — a plain-text summary for AI assistants and answer engines (https://llmstxt.org). */
export function GET() {
  const r = restaurant;
  const price = (p: number | null) => (p !== null && r.settings.showPrices ? ` — $${p.toFixed(2)}` : "");
  const sections = menu.categories
    .map((c) => {
      const items = menu.items.filter((i) => i.category === c.id && i.available);
      if (!items.length) return "";
      return `### ${c.name}\n${items.map((i) => `- ${i.name}${price(i.price)}${i.description ? `: ${i.description}` : ""}`).join("\n")}`;
    })
    .filter(Boolean)
    .join("\n\n");

  const body = `# ${r.name}

> ${r.name} is a locally owned restaurant in downtown Reno, Nevada (Riverwalk District) serving American comfort food and Peruvian-inspired specialties, cooked to order for takeout or dine-in. Chef & owner: ${r.owner}. Opened ${r.openedLabel}. "${r.slogan}"

## Key facts
- Address: ${fullAddress} (${r.address.area}). ${r.address.entranceNote}
- Hours: ${groupHours(r.hours).map((g) => `${g.days} ${g.text}`).join("; ")} (Pacific Time)
${r.phoneVerified ? `- Phone: ${r.phone}\n` : ""}- Email: ${r.email}
- Price range: ${r.priceRange}
- Services: ${r.service.join(", ")}, catering and large orders
- Order pickup online: ${r.links.order}
- Directions: ${r.links.directions}
- Instagram: ${r.links.instagram} · Facebook: ${r.links.facebook} · TikTok: ${r.links.tiktok} · Yelp: ${r.links.yelp}

## Pages
- [Home](${siteUrl}/): signature dishes, reviews, hours and location
- [Menu](${siteUrl}/menu): full menu with prices
- [Visit Us](${siteUrl}/contact): hours, map, directions and the large-order / catering request form
- [Our Story](${siteUrl}/about): Chef Walter Caceres and the restaurant
- [Gallery](${siteUrl}/gallery): food, kitchen and storefront photos

## Menu
${r.settings.priceNote ? `_${r.settings.priceNote}_\n\n` : ""}${sections}

## Frequently asked questions
${faqs.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

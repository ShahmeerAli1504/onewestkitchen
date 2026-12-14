import { groupHours } from "./business-hours";
import { fullAddress, restaurant } from "./data";

/**
 * Plain, direct answers to the questions people ask search engines and AI assistants.
 * Shown on the page (FAQ section) and published as FAQPage structured data, built only from data/restaurant.json.
 */
const hours = groupHours(restaurant.hours)
  .map((g) => `${g.days}: ${g.text}`)
  .join("; ");

export const faqs: { q: string; a: string }[] = [
  {
    q: "Where is One West Kitchen located?",
    a: `One West Kitchen is at ${fullAddress}, in the Riverwalk District of downtown Reno, Nevada. ${restaurant.address.entranceNote}`,
  },
  {
    q: "What are One West Kitchen's hours?",
    a: `${hours}. Hours can change on holidays, so check our Google listing or call before you visit.`,
  },
  {
    q: "What kind of food does One West Kitchen serve?",
    a: "American comfort food and Peruvian-inspired specialties: beef saltado, smash burgers, Philly cheesesteaks, Wally's Sando, umami bowls, shrimp alfredo, penne pasta and loaded smashed fries, all cooked to order.",
  },
  {
    q: "Can I order One West Kitchen online for pickup?",
    a: "Yes. Order pickup online through DoorDash from the Order Online button on our website, or walk up to the window on Ralston Street and order in person.",
  },
  {
    q: "Is there seating inside, or is it takeout only?",
    a: "Both. Everything is packed to go, and there is dine-in seating inside if you'd like to eat with us.",
  },
  {
    q: "Does One West Kitchen do catering or large orders?",
    a: `Yes. Office lunches, events and big family orders are welcome. Send a request with the large-order form on our website or email ${restaurant.email}, and we'll confirm the details and send an invoice by email.`,
  },
  {
    q: "How much does a meal cost at One West Kitchen?",
    a: `Most plates are in the ${restaurant.priceRange} range.`,
  },
  {
    q: "Who owns One West Kitchen?",
    a: `One West Kitchen is locally owned by ${restaurant.ownerTitle.toLowerCase()} ${restaurant.owner}. It opened in downtown Reno in ${restaurant.openedLabel}.`,
  },
  ...(restaurant.phoneVerified
    ? [{ q: "How do I contact One West Kitchen?", a: `Call ${restaurant.phone} or email ${restaurant.email}.` }]
    : [{ q: "How do I contact One West Kitchen?", a: `Email ${restaurant.email}.` }]),
];

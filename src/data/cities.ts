// City landing pages. Only add a city here when there is real, city-specific
// content to say (climate, local distributors, local questions). Never clone
// a page with just the city name swapped - that is what gets flagged as spam.

export interface CityFaq { q: string; a: string }

export interface City {
  slug:        string;
  name:        string;
  state:       string;
  /** True only if Elegant Galaxy has authorised distributors there (see DISTRIBUTORS). */
  hasDistributors: boolean;
  metaTitle:   string;
  metaDescription: string;
  heroTitle:   string;
  heroIntro:   string;
  climate:     { heading: string; paragraphs: string[] };
  /** Cooler model ids from data/air-coolers.ts, with the reason each suits this city. */
  recommended: { modelId: string; label: string; why: string }[];
  localTips:   string[];
  faqs:        CityFaq[];
  relatedPosts: string[];
}

export const CITIES: City[] = [
  {
    slug:  "jaipur",
    name:  "Jaipur",
    state: "Rajasthan",
    hasDistributors: true,
    metaTitle:       "Air Coolers in Jaipur",
    metaDescription: "Commercial and domestic air coolers for Jaipur's dry summers, sold through authorised distributors in the city. Honest sizing advice, delivery and warranty terms.",
    heroTitle: "Air coolers built for Jaipur summers.",
    heroIntro: "Jaipur is hot and dry for most of the summer, which is exactly the weather an evaporative air cooler is good at. Here is how to pick the right Elegant Galaxy cooler for a Jaipur home, shop or workshop, and how to get it.",
    climate: {
      heading: "Why air coolers work so well in Jaipur",
      paragraphs: [
        "An air cooler cools by evaporating water, so it works best when the air is dry. Jaipur's pre-monsoon months, roughly April to June, are among the driest and hottest of the year, with daytime temperatures that regularly cross 40°C. In that kind of heat a cooler delivers a real drop in temperature at a fraction of the running cost of an air conditioner.",
        "The picture changes once the monsoon arrives. As humidity rises, evaporative cooling loses strength, so expect a cooler to be at its best before the rains and to feel milder once the air turns humid. If you want the full trade-off, our honest comparison of air coolers and air conditioners covers it.",
      ],
    },
    recommended: [
      { modelId: "d-ice-wind",    label: "Bedroom or small room",  why: "The 90L ICE WIND suits a bedroom, with three-side pads that pull air in from all around the unit." },
      { modelId: "d-wind-storm-plus", label: "Living room",        why: "The 110L WIND STORM+ carries more water for longer runs between refills in a larger room." },
      { modelId: "c-ice-cool-plus",   label: "Shop, workshop or hall", why: "The ICE COOL+ range (100L to 160L) is built for all-day duty in larger, more open spaces, such as a showroom or workshop floor." },
    ],
    localTips: [
      "Jaipur water is commonly hard, so mineral deposits build up on the cooling pads. Add a tablespoon of white vinegar to the tank weekly and plan to replace the pads once a season.",
      "Keep a window or door slightly open on the wall opposite the cooler. Cooler air in, warm air out, is what keeps the cooling cycle working.",
      "For shops with a shutter or open frontage, point the cooler's airflow at where people stand or work, not at the open door.",
      "Drain, dry and cover the cooler at the end of the season so the pads and tank don't grow mould over the winter.",
    ],
    faqs: [
      {
        q: "Are Elegant Galaxy air coolers sold in Jaipur?",
        a: "Yes. Elegant Galaxy products are sold in Jaipur through authorised distributors. Contact us with the product you want and we will connect you with the right one.",
      },
      {
        q: "Which air cooler is best for a Jaipur bedroom?",
        a: "For a typical bedroom, the 90L ICE WIND or WIND STORM is the usual choice. If the room is larger or the cooler runs for long stretches, step up to the 110L ICE WIND+ or WIND STORM+.",
      },
      {
        q: "Will an air cooler work during the Jaipur monsoon?",
        a: "It will still move air and give some relief, but evaporative cooling is weaker when humidity is high. Coolers are at their best in the dry pre-monsoon months. If humidity is your main problem, an air conditioner is the better tool.",
      },
      {
        q: "What are the payment and delivery terms for Jaipur orders?",
        a: "Orders are prepaid only (no Cash on Delivery) and transit costs are paid by the customer. Most metro cities receive delivery in 2 to 4 business days and other locations in 5 to 7, so confirm the lead time for your address when you enquire.",
      },
    ],
    relatedPosts: [
      "air-cooler-vs-air-conditioner",
      "choose-air-cooler-size-for-room",
      "air-cooler-maintenance-checklist",
    ],
  },
];

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug) ?? null;

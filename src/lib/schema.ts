// Shared schema.org (JSON-LD) builders. Every page pulls its structured data
// from here so the business details (name, address, phones, logo, socials)
// live in exactly one place and the Organization is defined once, in the root
// layout, then referenced everywhere else by @id.
import { MODELS as TV_MODELS, tvName, type TvModel } from "@/data/led-tvs";
import { MODELS as COOLER_MODELS, TYPE_IMAGES, coolerName, type CoolerModel } from "@/data/air-coolers";
import { CAPACITIES, CAPACITY_SPECS, COMMON_SPECS as WASHER_COMMON, washerName } from "@/data/washing-machines";
import { NAME as COOKTOP_NAME, MODEL_NUMBER as COOKTOP_MODEL, WATTS, COMMON_SPECS as COOKTOP_COMMON, IMAGES as COOKTOP_IMAGES } from "@/data/infrared-cooktops";
import type { BlogPost } from "@/data/blog-posts";
import type { SupportArticle } from "@/data/support-articles";

export const SITE_URL = "https://elegantgalaxy.in";
export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const BRAND = "Elegant Galaxy";
const CONTEXT = "https://schema.org";

/** Absolute URL for a site path or /public asset (spaces are encoded). */
export const abs = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${encodeURI(path)}`;

const orgRef = { "@id": ORG_ID };

const CARE_HOURS = {
  "@type": "OpeningHoursSpecification",
  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  opens: "09:00",
  closes: "18:00",
};

export const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress:
    "Garhi Guldhar, Pillar No. 639, M-112, Meerut Rd, opposite Crown Honda Delhi, Raj Nagar Extension",
  addressLocality: "Ghaziabad",
  addressRegion: "Uttar Pradesh",
  postalCode: "201003",
  addressCountry: "IN",
};

const OFFER_CATEGORIES = [
  { name: "LED TVs", url: "/products/led-tvs", description: "Android TV, webOS, Google TV, frameless TVs and interactive smart boards" },
  { name: "Washing Machines", url: "/products/washing-machines", description: "Semi-automatic washing machines from 7 kg to 12 kg" },
  { name: "Air Coolers", url: "/products/air-coolers", description: "Commercial and domestic air coolers from 90 L to 160 L" },
  { name: "Infrared Cooktops", url: "/products/infrared-cooktops", description: "Single burner ceramic glass infrared cooktop with touch controls" },
];

// ── Site-wide nodes (rendered once in the root layout) ────────────────────────

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: BRAND,
    url: SITE_URL,
    description:
      "Indian home appliance brand making LED TVs, washing machines, air coolers, and infrared cooktops since 2012.",
    foundingDate: "2012",
    taxID: "09AAFCE8346R1ZR",
    logo: { "@type": "ImageObject", url: abs("/eg-logo.png"), width: 256, height: 256 },
    image: abs("/og-image.png"),
    email: "contact@elegantgalaxy.in",
    address: ADDRESS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: "+91-9540699333",
        email: "contact@elegantgalaxy.in",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
        hoursAvailable: CARE_HOURS,
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+91-9540064444",
        email: "contact@elegantgalaxy.in",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      "https://www.instagram.com/elegantgalaxycustomercare",
      "https://www.facebook.com/elegantgalaxy",
      "https://x.com/elegantgalaxyin",
    ],
    areaServed: { "@type": "Country", name: "India" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Elegant Galaxy Appliances",
      itemListElement: OFFER_CATEGORIES.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        url: abs(c.url),
        description: c.description,
      })),
    },
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BRAND,
    alternateName: ["ElegantGalaxy", "elegantgalaxy.in"],
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: orgRef,
  };
}

/** The graph rendered site-wide from the root layout. */
export const siteGraph = () => ({
  "@context": CONTEXT,
  "@graph": [organizationNode(), websiteNode()],
});

// ── Generic page helpers ──────────────────────────────────────────────────────

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  };
}

export function webPageSchema(opts: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage" | "FAQPage";
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": CONTEXT,
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: orgRef,
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": CONTEXT,
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.path),
    })),
  };
}

/** Store details for the contact page, so Google can match the business to a place. */
export function localBusinessSchema() {
  return {
    "@context": CONTEXT,
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#localbusiness`,
    name: BRAND,
    url: SITE_URL,
    image: abs("/og-image.png"),
    logo: abs("/eg-logo.png"),
    telephone: "+91-9540699333",
    email: "contact@elegantgalaxy.in",
    address: ADDRESS,
    openingHoursSpecification: CARE_HOURS,
    areaServed: { "@type": "Country", name: "India" },
    parentOrganization: orgRef,
    sameAs: organizationNode().sameAs,
  };
}

// ── Products ──────────────────────────────────────────────────────────────────

type Prop = { name: string; value: string | number };
type Variant = { name: string; sku?: string; image?: string; props?: Prop[] };

const propNodes = (props: Prop[] = []) =>
  props.map((p) => ({ "@type": "PropertyValue", name: p.name, value: String(p.value) }));

/**
 * A Product, or a ProductGroup when `variants` is given (one model sold in several
 * sizes). No `offers` on purpose: the site has no public prices, and an Offer
 * without a price fails Google's validation.
 */
function productSchema(opts: {
  id: string;
  name: string;
  description: string;
  path: string;
  images: string[];
  category: string;
  sku?: string;
  props?: Prop[];
  variants?: Variant[];
  variesBy?: string;
}) {
  const base = {
    "@context": CONTEXT,
    name: opts.name,
    description: opts.description,
    url: abs(opts.path),
    image: opts.images.map(abs),
    brand: { "@type": "Brand", name: BRAND },
    manufacturer: orgRef,
    category: opts.category,
    additionalProperty: propNodes(opts.props),
  };
  if (opts.variants?.length) {
    return {
      ...base,
      "@type": "ProductGroup",
      "@id": `${abs(opts.path)}#product`,
      productGroupID: opts.id,
      variesBy: [`https://schema.org/${opts.variesBy ?? "size"}`],
      hasVariant: opts.variants.map((v) => ({
        "@type": "Product",
        name: v.name,
        ...(v.sku ? { sku: v.sku, mpn: v.sku } : {}),
        image: abs(v.image ?? opts.images[0]),
        brand: { "@type": "Brand", name: BRAND },
        additionalProperty: propNodes(v.props),
      })),
    };
  }
  return {
    ...base,
    "@type": "Product",
    "@id": `${abs(opts.path)}#product`,
    ...(opts.sku ? { sku: opts.sku, mpn: opts.sku } : {}),
  };
}

export function tvProductSchema(model: TvModel) {
  const isBoard = model.id === "smart-board";
  const images = model.gallery ?? (model.images ? [model.images.front] : []);
  const name = isBoard ? "EG Interactive Smart Teaching Board" : `EG ${model.type} Smart LED`;
  const sizeList = model.sizes.map((s) => `${s}"`).join(", ");
  return productSchema({
    id: model.id,
    name,
    description: `Elegant Galaxy ${isBoard ? "interactive smart board" : `${model.platform} smart LED TV`} available in ${sizeList}. Made in India by Elegant Galaxy with a 1-year replacement warranty.`,
    path: `/products/led-tvs/${model.id}`,
    images: images.length ? images : ["/og-image.png"],
    category: isBoard ? "Interactive Smart Board" : "LED TV",
    props: [
      { name: "Platform", value: model.platform },
      { name: "Available sizes", value: sizeList },
    ],
    variants: isBoard && model.panelSpecs
      ? model.sizes.map((s) => ({
          name: tvName(model, s),
          sku: model.panelSpecs?.[s]?.modelNumber,
          props: [
            { name: "Screen size", value: `${s}"` },
            { name: "Resolution", value: model.resolution[s] ?? "" },
          ],
        }))
      : undefined,
  });
}

export function coolerProductSchema(model: CoolerModel) {
  const img = model.images?.front ?? TYPE_IMAGES[model.type];
  const side = model.images?.side;
  return productSchema({
    id: model.id,
    name: `EG ${model.name} Air Cooler`,
    description: `Elegant Galaxy ${model.name} ${model.type} air cooler in ${model.capacities.map((c) => `${c}L`).join(", ")} with honeycomb cooling pads and ${model.airDelivery} CMH air delivery.`,
    path: `/products/air-coolers/${model.id}`,
    images: side ? [img, side] : [img],
    category: "Air Cooler",
    props: [
      { name: "Type", value: model.type },
      { name: "Body material", value: model.bodyMaterial },
      { name: "Motor", value: model.motor },
      { name: "Fan size", value: model.fanSize },
      { name: "Speed", value: `${model.rpm} RPM` },
      { name: "Air delivery", value: `${model.airDelivery} CMH` },
    ],
    variants: model.capacities.map((c) => ({
      name: coolerName(model, c),
      sku: model.capacitySpecs[c]?.modelNumber,
      props: [
        { name: "Tank capacity", value: `${c} L` },
        ...(model.capacitySpecs[c] ? [{ name: "Air throw", value: `${model.capacitySpecs[c].airThrow} ft` }] : []),
      ],
    })),
  });
}

export function washerProductSchema() {
  const images = CAPACITIES.map((c) => CAPACITY_SPECS[c].image).filter((v, i, a) => a.indexOf(v) === i);
  return productSchema({
    id: "semi-automatic-washing-machine",
    name: "EG Semi-Automatic Washing Machine",
    description: `Elegant Galaxy semi-automatic washing machine in ${CAPACITIES.map((c) => `${c} kg`).join(", ")} with a ${WASHER_COMMON.pulsator.toLowerCase()} and ${WASHER_COMMON.spinTub.toLowerCase()}.`,
    path: "/products/washing-machines",
    images,
    category: "Washing Machine",
    props: [
      { name: "Pulsator", value: WASHER_COMMON.pulsator },
      { name: "Body material", value: WASHER_COMMON.bodyMaterial },
      { name: "Spin tub", value: WASHER_COMMON.spinTub },
    ],
    variants: CAPACITIES.map((c) => ({
      name: washerName(c),
      sku: CAPACITY_SPECS[c].modelNumber,
      image: CAPACITY_SPECS[c].image,
      props: [
        { name: "Washing capacity", value: `${c} kg` },
        { name: "Motor", value: CAPACITY_SPECS[c].motor },
        { name: "Filter", value: CAPACITY_SPECS[c].filterType },
      ],
    })),
  });
}

export function cooktopProductSchema() {
  return productSchema({
    id: COOKTOP_MODEL,
    name: COOKTOP_NAME,
    description: `Elegant Galaxy single burner infrared cooktop with a ${COOKTOP_COMMON.surface.toLowerCase()} surface, ${COOKTOP_COMMON.controls.toLowerCase()}, ${WATTS} W power and a ${COOKTOP_COMMON.timerMinutes}-minute timer.`,
    path: "/products/infrared-cooktops",
    images: [COOKTOP_IMAGES.front, COOKTOP_IMAGES.top, COOKTOP_IMAGES.box],
    category: "Infrared Cooktop",
    sku: COOKTOP_MODEL,
    props: [
      { name: "Power", value: `${WATTS} W` },
      { name: "Burners", value: COOKTOP_COMMON.burners },
      { name: "Surface", value: COOKTOP_COMMON.surface },
      { name: "Controls", value: COOKTOP_COMMON.controls },
      { name: "Dimensions", value: COOKTOP_COMMON.dimensions },
      { name: "Warranty", value: COOKTOP_COMMON.warranty },
    ],
  });
}

// ── Content ───────────────────────────────────────────────────────────────────

export function blogPostingSchema(post: BlogPost) {
  return {
    "@context": CONTEXT,
    "@type": "BlogPosting",
    "@id": `${abs(`/blog/${post.slug}`)}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    image: abs("/og-image.png"),
    keywords: post.tags.join(", "),
    inLanguage: "en-IN",
    mainEntityOfPage: abs(`/blog/${post.slug}`),
    author: { "@type": "Person", name: post.author.name, jobTitle: post.author.role },
    publisher: orgRef,
  };
}

/** HowTo when the article has numbered steps, otherwise a TechArticle. */
export function supportArticleSchema(article: SupportArticle) {
  const path = `/support/${article.slug}`;
  const steps = article.sections.flatMap((s) => (s.type === "steps" ? s.steps : []));
  if (steps.length) {
    return {
      "@context": CONTEXT,
      "@type": "HowTo",
      "@id": `${abs(path)}#howto`,
      name: article.title,
      description: article.description,
      url: abs(path),
      inLanguage: "en-IN",
      step: steps.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: s.title,
        text: s.body,
      })),
    };
  }
  return {
    "@context": CONTEXT,
    "@type": "TechArticle",
    "@id": `${abs(path)}#article`,
    headline: article.title,
    description: article.description,
    url: abs(path),
    keywords: article.tags.join(", "),
    inLanguage: "en-IN",
    mainEntityOfPage: abs(path),
    author: orgRef,
    publisher: orgRef,
  };
}

// Convenience lists for category pages.
export const tvItemList = () =>
  itemListSchema("Elegant Galaxy LED TVs", TV_MODELS.map((m) => ({ name: m.id === "smart-board" ? "Interactive Smart Board" : m.platform, path: `/products/led-tvs/${m.id}` })));

export const coolerItemList = () =>
  itemListSchema("Elegant Galaxy Air Coolers", COOLER_MODELS.map((m) => ({ name: `${m.name} Air Cooler`, path: `/products/air-coolers/${m.id}` })));

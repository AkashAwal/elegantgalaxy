import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CITIES, getCity } from "@/data/cities";
import { MODELS, PHONE, PHONE_DISPLAY, WA_BASE } from "@/data/air-coolers";
import { BLOG_POSTS } from "@/data/blog-posts";
import OrderTermsNotice from "@/components/OrderTermsNotice";

const BASE = "https://elegantgalaxy.in";

export async function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ city: string }> }
): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) return {};
  return {
    title:       city.metaTitle,
    description: city.metaDescription,
    alternates:  { canonical: `/cities/${city.slug}` },
    openGraph:   { title: city.metaTitle, description: city.metaDescription, type: "website" },
  };
}

const card = { background: "#fff", borderRadius: 16, padding: "22px 24px", boxShadow: "0 2px 10px rgba(0,0,0,0.07)" } as const;

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getCity(slug);
  if (!city) notFound();

  const waUrl = `${WA_BASE}?text=${encodeURIComponent(`Hi, I'm in ${city.name} and I'd like help choosing an air cooler.`)}`;
  const posts = city.relatedPosts
    .map((s) => BLOG_POSTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => !!p);

  // Plain WebPage + breadcrumbs + FAQ. No LocalBusiness, ratings or reviews: we
  // only mark up what is actually on the page and true.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type":    "WebPage",
      name:       city.metaTitle,
      description: city.metaDescription,
      url:        `${BASE}/cities/${city.slug}`,
      isPartOf:   { "@type": "WebSite", name: "Elegant Galaxy", url: BASE },
    },
    {
      "@context": "https://schema.org",
      "@type":    "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home",         item: BASE },
        { "@type": "ListItem", position: 2, name: "Air Coolers",  item: `${BASE}/products/air-coolers` },
        { "@type": "ListItem", position: 3, name: city.name,      item: `${BASE}/cities/${city.slug}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type":    "FAQPage",
      mainEntity: city.faqs.map((f) => ({
        "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <main id="main-content" style={{ background: "#f5f5f7", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section style={{ background: "#1d1d1f", paddingTop: 72, paddingBottom: 80 }}>
        <div className="mx-auto max-w-[1440px] px-8">
          <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(245,245,247,0.4)", marginBottom: 18 }}>
            Air Coolers · {city.name}, {city.state}
          </p>
          <h1 className="text-[34px] sm:text-[48px]" style={{ fontWeight: 700, letterSpacing: "-0.03em", color: "#f5f5f7", lineHeight: 1.08, marginBottom: 18, maxWidth: 760 }}>
            {city.heroTitle}
          </h1>
          <p style={{ fontSize: 17, lineHeight: 1.6, color: "rgba(245,245,247,0.6)", maxWidth: 640, marginBottom: 28 }}>
            {city.heroIntro}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", height: 46, padding: "0 28px", borderRadius: 980, fontSize: 15, fontWeight: 600, color: "#fff", background: "#25D366", textDecoration: "none" }}>
              WhatsApp Us
            </a>
            <a href={`tel:${PHONE}`}
              style={{ display: "inline-flex", alignItems: "center", height: 46, padding: "0 28px", borderRadius: 980, fontSize: 15, fontWeight: 600, color: "#f5f5f7", border: "1.5px solid rgba(245,245,247,0.3)", textDecoration: "none" }}>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1100px] px-8" style={{ paddingTop: 40, paddingBottom: 64, display: "flex", flexDirection: "column", gap: 40 }}>

        {/* Climate */}
        <section>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 14 }}>{city.climate.heading}</h2>
          {city.climate.paragraphs.map((p, i) => (
            <p key={i} style={{ fontSize: 16, lineHeight: 1.7, color: "#424245", marginBottom: 12, maxWidth: 760 }}>
              {i === city.climate.paragraphs.length - 1
                ? <>{p} Read: <Link href="/blog/air-cooler-vs-air-conditioner" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>air cooler vs air conditioner</Link>.</>
                : p}
            </p>
          ))}
        </section>

        {/* Recommended models */}
        <section>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 16 }}>Which cooler for which space in {city.name}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: 16 }}>
            {city.recommended.map((r) => {
              const m = MODELS.find((x) => x.id === r.modelId);
              if (!m) return null;
              return (
                <div key={r.modelId} style={card}>
                  <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6e6e73", marginBottom: 6 }}>{r.label}</p>
                  <p style={{ fontSize: 18, fontWeight: 700, color: "#1d1d1f", marginBottom: 8 }}>{m.name}</p>
                  <p style={{ fontSize: 14.5, lineHeight: 1.6, color: "#6e6e73", marginBottom: 14 }}>{r.why}</p>
                  <Link href={`/products/air-coolers/${m.id}`} style={{ fontSize: 14, fontWeight: 600, color: "#0071e3", textDecoration: "none" }}>
                    View {m.name} →
                  </Link>
                </div>
              );
            })}
          </div>
          <p style={{ fontSize: 14.5, color: "#6e6e73", marginTop: 14 }}>
            Not sure about size?{" "}
            <Link href="/blog/choose-air-cooler-size-for-room" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>How to choose the right air cooler size</Link>
            {" "}or browse the{" "}
            <Link href="/products/air-coolers" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>full air cooler range</Link>.
          </p>
        </section>

        {/* Local tips */}
        <section>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 14 }}>Tips for running a cooler in {city.name}</h2>
          <ul style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 760, paddingLeft: 20, listStyle: "disc" }}>
            {city.localTips.map((t) => (
              <li key={t} style={{ fontSize: 16, lineHeight: 1.65, color: "#424245" }}>{t}</li>
            ))}
          </ul>
          <p style={{ fontSize: 14.5, color: "#6e6e73", marginTop: 14 }}>
            More in our{" "}
            <Link href="/blog/air-cooler-maintenance-checklist" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>seasonal maintenance checklist</Link>
            {" "}and the{" "}
            <Link href="/support/air-cooler-setup" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>first-time setup guide</Link>.
          </p>
        </section>

        {/* Where to buy / terms */}
        <section>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 14 }}>Buying in {city.name}</h2>
          {city.hasDistributors && (
            <p style={{ fontSize: 16, lineHeight: 1.7, color: "#424245", maxWidth: 760, marginBottom: 16 }}>
              Elegant Galaxy is sold in {city.name} through authorised distributors. Tell us the model and your area and we will connect you with the right one. Warranty and service follow our standard{" "}
              <Link href="/support/warranty" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>warranty terms</Link>.
            </p>
          )}
          <OrderTermsNotice />
        </section>

        {/* FAQ (rendered in full, matches the FAQPage markup) */}
        <section>
          <h2 style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 16 }}>{city.name} air cooler FAQs</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 760 }}>
            {city.faqs.map((f) => (
              <div key={f.q} style={card}>
                <h3 style={{ fontSize: 16.5, fontWeight: 600, color: "#1d1d1f", marginBottom: 6 }}>{f.q}</h3>
                <p style={{ fontSize: 15, lineHeight: 1.65, color: "#6e6e73" }}>{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related reading */}
        {posts.length > 0 && (
          <section>
            <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em", color: "#1d1d1f", marginBottom: 14 }}>Related reading</h2>
            <ul style={{ display: "flex", flexDirection: "column", gap: 8, paddingLeft: 20, listStyle: "disc" }}>
              {posts.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} style={{ fontSize: 15.5, color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>{p.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p style={{ fontSize: 14, color: "#6e6e73" }}>
          Questions? <Link href="/contact" style={{ color: "#0071e3", fontWeight: 600, textDecoration: "underline" }}>Contact our team</Link>.
        </p>
      </div>
    </main>
  );
}

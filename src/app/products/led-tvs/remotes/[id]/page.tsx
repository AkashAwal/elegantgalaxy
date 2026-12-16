import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { REMOTES } from "@/data/remotes";
import { PHONE, PHONE_DISPLAY } from "@/data/led-tvs";
import EnquireButton from "@/components/EnquireButton";

export async function generateStaticParams() {
  return REMOTES.map((r) => ({ id: r.id }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const remote = REMOTES.find((r) => r.id === id);
  if (!remote) return {};
  const title = `${remote.name} | Elegant Galaxy`;
  const description = `${remote.name} - precision-crafted remote for Elegant Galaxy LED TVs. Enquire with your model number.`;
  const images = [{ url: remote.ogImage, width: 1200, height: 630, alt: remote.name }];
  return {
    title:       { absolute: title },
    description,
    alternates:  { canonical: `/products/led-tvs/remotes/${id}` },
    openGraph:   { title, description, type: "website", url: `/products/led-tvs/remotes/${id}`, images },
    twitter:     { card: "summary_large_image", title, description, images: [remote.ogImage] },
  };
}

export default async function RemoteDetailPage(
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const remote = REMOTES.find((r) => r.id === id);
  if (!remote) notFound();

  return (
    <main id="main-content" style={{ background: "#f5f5f7", minHeight: "100vh" }}>
      <div className="mx-auto max-w-[1440px] px-8" style={{ paddingTop: 20, paddingBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#6e6e73" }}>
          <Link href="/" style={{ color: "#6e6e73", textDecoration: "none" }}>Home</Link>
          <ChevronRight size={13} />
          <Link href="/products/led-tvs" style={{ color: "#6e6e73", textDecoration: "none" }}>LED TVs</Link>
          <ChevronRight size={13} />
          <Link href="/products/led-tvs/remotes" style={{ color: "#6e6e73", textDecoration: "none" }}>Remotes</Link>
          <ChevronRight size={13} />
          <span style={{ color: "#1d1d1f", fontWeight: 500 }}>{remote.name}</span>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-8" style={{ paddingTop: 24, paddingBottom: 64 }}>
        <div className="flex flex-col sm:flex-row items-center gap-10" style={{ background: "#fff", borderRadius: 20, padding: "40px 44px" }}>
          <div style={{ flexShrink: 0 }}>
            <Image src={remote.image} alt={remote.name} width={120} height={400} priority
              style={{ height: 360, width: "auto", objectFit: "contain" }} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6e6e73", marginBottom: 10 }}>
              Precision-Crafted
            </p>
            <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", color: "#1d1d1f", marginBottom: 14 }}>
              {remote.name}
            </h1>
            <p style={{ fontSize: 16, color: "#6e6e73", lineHeight: 1.65, maxWidth: 480, marginBottom: 24 }}>
              A remote built to match your Elegant Galaxy TV - sleek, responsive, and made to last.
              Share your TV model number and we&apos;ll confirm the right fit.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <EnquireButton
                product={remote.name}
                shareUrl={remote.shareUrl}
                style={{ height: 46, padding: "0 28px", borderRadius: 980, fontSize: 15, fontWeight: 600, color: "#fff", background: "#0071e3", border: "none" }}
              >
                Enquire Now
              </EnquireButton>
              <a href={`tel:${PHONE}`}
                style={{ display: "inline-flex", alignItems: "center", height: 46, padding: "0 28px", borderRadius: 980, fontSize: 15, fontWeight: 600, color: "#1d1d1f", border: "1.5px solid rgba(0,0,0,0.15)", textDecoration: "none" }}>
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

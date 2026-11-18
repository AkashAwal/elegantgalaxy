import Image from "next/image";
import Link from "next/link";

// Static homepage hero. Source image is 2160x1350 (16:10) with the product on
// the right and empty space on the left, where the text sits on desktop.
// On mobile the image is shown on top and the text stacks beneath it.
export default function HeroBanner() {
  return (
    <section
      className="relative overflow-hidden flex flex-col lg:block lg:min-h-[560px] lg:h-[min(85svh,46vw)]"
      style={{ background: "#031030" }}
    >
      {/* Banner image */}
      <div className="relative w-full aspect-[4/5] lg:absolute lg:inset-0 lg:aspect-auto">
        {/* Mobile only: fade the bottom of the image into the text area */}
        <div
          className="absolute inset-x-0 bottom-0 z-[1] h-1/2 lg:hidden"
          style={{ background: "linear-gradient(to bottom, rgba(3,16,48,0) 0%, #031030 85%)" }}
        />
        <Image
          src="/hero-air-cooler.jpg"
          alt="Elegant Galaxy air cooler with cool air flowing from the front"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[96%_center] lg:object-[75%_center]"
        />
      </div>

      {/* Text */}
      <div className="relative z-[2] -mt-28 px-6 pb-12 text-center lg:mt-0 lg:absolute lg:inset-y-0 lg:left-[clamp(24px,5vw,80px)] lg:flex lg:max-w-[460px] lg:flex-col lg:justify-center lg:p-0 lg:text-left">
        <p
          className="mb-3.5 hidden uppercase lg:block"
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.55)",
          }}
        >
          Air Coolers
        </p>
        <h2
          style={{
            fontSize: "clamp(34px, 4vw, 64px)",
            fontWeight: 700,
            color: "#f5f5f7",
            lineHeight: 1.08,
            letterSpacing: "-0.023em",
            marginBottom: 16,
          }}
        >
          Built for Indian summers.
        </h2>
        <p
          style={{
            fontSize: "clamp(15px, 1.15vw, 18px)",
            color: "rgba(245,245,247,0.72)",
            lineHeight: 1.65,
            marginBottom: 28,
          }}
        >
          Powerful honeycomb-pad air coolers for homes and commercial spaces,
          from 90 L to 160 L.
        </p>

        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start">
          <Link
            href="/products/air-coolers"
            className="inline-flex items-center justify-center rounded-full bg-[#0071e3] px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#0077ed]"
          >
            Explore Air Coolers
          </Link>
          <Link
            href="/distributors/apply"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Become a Distributor
          </Link>
        </div>
      </div>
    </section>
  );
}

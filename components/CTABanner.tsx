import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { business } from "@/lib/business";

export function CTABanner({
  title = "Need service today? We pick up the phone.",
  subtitle = `Same-day service across the Inland Empire. Honest pricing, no upsell. Call now or request a quote — we'll get back to you fast.`,
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="section">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-gradient p-10 shadow-lift sm:p-14">
          <BgPattern />
          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">
                Mac&apos;s Aire Service · Since {business.established}
              </p>
              <h2 className="mt-3 font-display text-display-md font-bold text-white">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75">
                {subtitle}
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <a
                href={business.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-base font-semibold text-primary shadow-card transition-all hover:bg-cobalt-50 active:scale-[0.98] tabular"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {business.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:bg-white/10"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function BgPattern() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-cobalt-500/20 blur-3xl" />
    </div>
  );
}

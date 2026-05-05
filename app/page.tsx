import Link from "next/link";
import { ArrowRight, Flame, Wrench, AlertTriangle } from "lucide-react";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { ServiceCard } from "@/components/ServiceCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTABanner } from "@/components/CTABanner";
import { BrandStrip } from "@/components/BrandStrip";
import { StarRow } from "@/components/StarRow";
import { services } from "@/lib/services";
import { serviceAreas } from "@/lib/serviceAreas";
import { business } from "@/lib/business";
import { reviews } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: `AC Repair San Bernardino | Mac's Aire Service Since ${business.established}`,
  description: `Family-owned AC repair, heating, and HVAC service in San Bernardino, CA. Licensed C-20 contractor since ${business.established}. Call ${business.phone}.`,
  alternates: { canonical: "/" },
};

// Real Google reviews picked for the home page. James Ernst leads
// (the $200-vs-$13K story is a flagship). Linda Auzenne adds long-tenure
// trust signal. James adds technician-level credibility.
const homeIds = ["james-ernst", "linda-auzenne", "james-local-guide"] as const;
const homeReviews = homeIds
  .map((id) => reviews.find((r) => r.id === id))
  .filter((r): r is NonNullable<typeof r> => Boolean(r));

const problems = [
  {
    Icon: AlertTriangle,
    title: "AC stopped on a 100° day",
    text: "Our average response on summer no-cool calls is same-day. We diagnose the actual root cause before quoting — no parts shotgunning.",
  },
  {
    Icon: Flame,
    title: "Furnace won't light",
    text: "We test combustion safety on every heating call and won't leave a unit running until we know it's safe. Cracked heat exchangers get camera-verified.",
  },
  {
    Icon: Wrench,
    title: "Old system on its last legs",
    text: "We do real Manual J load calcs before quoting a replacement so you get a system sized for your house — not the unit we have most of in the truck.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero
        title={
          <>
            AC Repair &amp; Heating Service<br />
            <span className="text-accent">in San Bernardino, CA.</span>
          </>
        }
        subtitle={`Family-owned since ${business.established}. Honest diagnostics, fair pricing, work done right the first time. Two generations of HVAC technicians serving the Inland Empire.`}
      />

      <TrustStrip />

      {/* Problem -> Solution */}
      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Why homeowners call us first</p>
            <h2 className="mt-3 font-display text-display-md font-bold text-primary">
              When your HVAC fails, you don&apos;t need a sales pitch.
            </h2>
            <p className="prose-body mt-4 max-w-xl">
              You need a technician who shows up, finds the actual problem, tells you the truth about it, and fixes it. That&apos;s the entire reason Mac&apos;s Aire has stayed busy for 38 years.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {problems.map(({ Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-border bg-white p-7 shadow-card">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-cobalt-50 text-accent ring-1 ring-cobalt-100">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-primary">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-muted/30" id="services">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="eyebrow">Services</p>
              <h2 className="mt-3 font-display text-display-md font-bold text-primary">
                Full-service residential HVAC.
              </h2>
              <p className="prose-body mt-4">
                We work on all makes and models of heaters, forced air units, furnaces, and air conditioners — for residential, mobile homes, and light industrial.
              </p>
            </div>
            <Link
              href="/services/air-conditioning"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              See all services
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand strip */}
      <BrandStrip />

      {/* Reviews / Aggregate Rating */}
      <section className="section" id="reviews">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Reviews</p>
              <h2 className="mt-3 font-display text-display-md font-bold text-primary">
                {business.rating.aggregate} stars from {business.rating.count}+ neighbors.
              </h2>
              <div className="mt-5 flex items-center gap-3">
                <StarRow rating={business.rating.aggregate} size={20} />
                <span className="text-sm font-semibold text-secondary tabular">
                  {business.rating.aggregate} / 5 on Google
                </span>
              </div>
              <p className="prose-body mt-4">
                Two generations of repeat customers in San Bernardino, Highland, Redlands, Fontana, Rialto, Yucaipa, Colton, and Grand Terrace.
              </p>
              <Link href="/reviews" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover">
                Read all reviews
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-5 lg:col-span-8 sm:grid-cols-2 xl:grid-cols-3">
              {homeReviews.map((r, i) => (
                <TestimonialCard key={r.id} review={r} featured={i === 0} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section bg-primary text-white">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">
                Service Area
              </p>
              <h2 className="mt-3 font-display text-display-md font-bold text-white">
                Serving 8 cities across the Inland Empire.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">
                Our shop is in San Bernardino. We&apos;re close to every neighborhood we serve — most service calls are within 15 minutes of our door.
              </p>
              <Link
                href="/service-area"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-300 hover:text-white"
              >
                See full service area
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              {serviceAreas.map((a) => (
                <Link
                  key={a.slug}
                  href={`/service-area/${a.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur transition-all hover:bg-white/10 hover:border-cobalt-300/40"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-white">{a.city}, CA</p>
                    <p className="text-xs text-white/55 tabular">
                      {a.zipCodes.slice(0, 2).join(" · ")}
                    </p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-white/40 transition-all group-hover:translate-x-1 group-hover:text-cobalt-300" aria-hidden />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

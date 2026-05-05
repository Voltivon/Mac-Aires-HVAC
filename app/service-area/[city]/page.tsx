import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, ArrowRight, MapPin, Check } from "lucide-react";
import { serviceAreas, getServiceArea } from "@/lib/serviceAreas";
import { services } from "@/lib/services";
import { business } from "@/lib/business";
import { ServiceAreaSchema } from "@/components/schema/ServiceAreaSchema";
import { TrustStrip } from "@/components/TrustStrip";
import { ServiceCard } from "@/components/ServiceCard";
import { CTABanner } from "@/components/CTABanner";
import { TestimonialCard } from "@/components/TestimonialCard";
import { reviews } from "@/lib/testimonials";

export function generateStaticParams() {
  return serviceAreas.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params;
  const area = getServiceArea(city);
  if (!area) return {};
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `/service-area/${area.slug}` },
    openGraph: { title: area.metaTitle, description: area.metaDescription, type: "website" },
  };
}

const cityReviewIds = ["james-ernst", "linda-auzenne"] as const;
const cityReviews = cityReviewIds
  .map((id) => reviews.find((r) => r.id === id))
  .filter((r): r is NonNullable<typeof r> => Boolean(r));

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params;
  const area = getServiceArea(city);
  if (!area) notFound();

  const siblings = serviceAreas.filter((a) => a.slug !== area.slug).slice(0, 3);

  return (
    <>
      <ServiceAreaSchema area={area} />

      <section className="relative overflow-hidden bg-trust-gradient">
        <div className="container-page py-16 lg:py-24">
          <Link href="/service-area" className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            ← Service Area
          </Link>
          <div className="mt-4 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2">
                <span className="badge">
                  <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden />
                  {area.city}, CA · {area.zipCodes.join(" · ")}
                </span>
              </div>
              <h1 className="mt-5 font-display text-display-xl font-bold text-primary">
                {area.hero}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary">
                {area.intro}
              </p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondary">
                {area.localContext}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={business.phoneHref} className="btn-primary text-base px-6 py-3.5 tabular">
                  <Phone className="h-4 w-4" aria-hidden />
                  Call {business.phone}
                </a>
                <Link href="/contact" className="btn-secondary text-base px-6 py-3.5">
                  Request a Quote
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
                <p className="eyebrow">Why neighbors choose us</p>
                <ul className="mt-4 space-y-3">
                  {[
                    `${business.yearsInBusiness}+ years serving ${area.city} and the Inland Empire`,
                    `Same-day service on most ${area.city} repair calls`,
                    "Honest, flat-rate diagnostics — no upsell pressure",
                    "All major brands · residential, mobile homes, and light industrial",
                    `CA Lic #${business.licenses[0].number} · C-20 HIC`,
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-secondary">
                      <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-success/10 text-success">
                        <Check className="h-3 w-3" aria-hidden strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
                {area.landmarks.length > 0 && (
                  <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">
                    Familiar with {area.landmarks.slice(0, 2).join(" and ")} — we know {area.city} like locals because we are locals.
                  </p>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <TrustStrip />

      <section className="section">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Services in {area.city}</p>
            <h2 className="mt-3 font-display text-display-md font-bold text-primary">
              Full HVAC service for {area.city} homes.
            </h2>
            <p className="prose-body mt-4">
              From a quick capacitor swap to a full system replacement, we&apos;ve got {area.city} covered.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.slug} service={s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-muted/30">
        <div className="container-page">
          <p className="eyebrow">What customers say</p>
          <h2 className="mt-3 font-display text-display-md font-bold text-primary">
            Two generations of repeat customers.
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {cityReviews.map((r) => (
              <TestimonialCard key={r.id} review={r} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <p className="eyebrow">Nearby service areas</p>
          <h2 className="mt-3 font-display text-display-md font-bold text-primary">
            We&apos;re your neighbors here too.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {siblings.map((s) => (
              <Link
                key={s.slug}
                href={`/service-area/${s.slug}`}
                className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-lift hover:border-accent/30"
              >
                <div>
                  <p className="font-display text-base font-bold text-primary">{s.city}, CA</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">HVAC service</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 group-hover:text-accent transition-all" aria-hidden />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        title={`Need HVAC service in ${area.city}? We pick up the phone.`}
        subtitle={`Same-day service across ${area.city} and the Inland Empire. Honest pricing, no upsell. Call ${business.phone} or request a quote.`}
      />
    </>
  );
}

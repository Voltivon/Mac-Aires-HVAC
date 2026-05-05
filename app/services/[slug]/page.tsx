import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Phone, ArrowRight, Snowflake, Flame, Wrench, ShieldCheck, Home as HomeIcon, Check } from "lucide-react";
import { services, getService } from "@/lib/services";
import { serviceAreas } from "@/lib/serviceAreas";
import { business } from "@/lib/business";
import { ServiceSchema } from "@/components/schema/ServiceSchema";
import { CTABanner } from "@/components/CTABanner";
import { TrustStrip } from "@/components/TrustStrip";
import { CityCard } from "@/components/CityCard";

const iconMap = { Snowflake, Flame, Wrench, ShieldCheck, Home: HomeIcon };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.metaTitle, description: service.metaDescription, type: "article" },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const Icon = iconMap[service.iconName];

  return (
    <>
      <ServiceSchema service={service} />

      <section className="relative overflow-hidden bg-trust-gradient">
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-7">
            <Link href="/" className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              ← Services
            </Link>
            <div className="mt-4 inline-flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-gradient text-white shadow-card">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span className="badge-trust">CA Lic #{business.licenses[0].number}</span>
            </div>
            <h1 className="mt-6 font-display text-display-xl font-bold text-primary">
              {service.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-secondary">
              {service.heroSubhead}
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
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-white p-7 shadow-card">
              <p className="eyebrow">What you get</p>
              <ul className="mt-4 space-y-3">
                {service.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm text-secondary">
                    <span className="mt-0.5 grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-success/10 text-success">
                      <Check className="h-3 w-3" aria-hidden strokeWidth={3} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <TrustStrip />

      <article className="section">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="prose-body text-lg leading-relaxed">{service.body.intro}</p>
            <div className="mt-12 space-y-12">
              {service.body.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className="font-display text-display-sm font-bold text-primary">{s.heading}</h2>
                  <div className="prose-body mt-4">
                    {s.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {service.faq.length > 0 && (
              <section className="mt-14">
                <h2 className="font-display text-display-sm font-bold text-primary">Frequently asked</h2>
                <dl className="mt-6 divide-y divide-border rounded-2xl border border-border bg-white">
                  {service.faq.map((f) => (
                    <div key={f.q} className="p-6">
                      <dt className="font-display text-base font-bold text-primary">{f.q}</dt>
                      <dd className="prose-body mt-2 text-sm">{f.a}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl bg-navy-gradient p-6 text-white shadow-lift">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-300">
                  Talk to a technician
                </p>
                <p className="mt-3 font-display text-2xl font-bold tabular">{business.phone}</p>
                <p className="mt-2 text-sm text-white/70">{business.hours.weekday}</p>
                <a
                  href={business.phoneHref}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden />
                  Call now
                </a>
                <Link
                  href="/contact"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white"
                >
                  Request a quote
                </Link>
              </div>
              <div className="rounded-2xl border border-border bg-white p-6 shadow-card">
                <p className="eyebrow">Other services</p>
                <ul className="mt-4 space-y-2.5">
                  {services
                    .filter((s) => s.slug !== service.slug)
                    .map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-secondary hover:bg-muted/60 hover:text-primary"
                        >
                          {s.shortTitle}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Service area links for SEO */}
      <section className="section bg-muted/30">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">Service area</p>
            <h2 className="mt-3 font-display text-display-md font-bold text-primary">
              {service.shortTitle} across the Inland Empire.
            </h2>
            <p className="prose-body mt-4">
              We bring {service.shortTitle.toLowerCase()} service to all 8 cities in our coverage area.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {serviceAreas.map((a) => (
              <CityCard key={a.slug} area={a} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

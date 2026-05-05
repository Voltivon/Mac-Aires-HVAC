import Link from "next/link";
import { Phone, ArrowRight, ShieldCheck, Clock, Wrench } from "lucide-react";
import { business } from "@/lib/business";
import { StarRow } from "@/components/StarRow";
import { reviews } from "@/lib/testimonials";

type HeroProps = {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  city?: string;
};

export function Hero({
  eyebrow = "Inland Empire HVAC · Since 1983",
  title,
  subtitle,
  primaryHref,
  primaryLabel,
  secondaryHref = "/contact",
  secondaryLabel = "Request a Quote",
  city,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-trust-gradient">
      <BackgroundGrid />
      <div className="container-page relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7 animate-fade-up">
          <div className="inline-flex items-center gap-2">
            <span className="badge-trust">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
              CA Lic #{business.licenses[0].number}
            </span>
            <span className="badge">
              <Wrench className="h-3.5 w-3.5 text-accent" aria-hidden />
              Family-owned
            </span>
          </div>
          <p className="mt-6 eyebrow">{eyebrow}</p>
          <h1 className="mt-3 font-display font-bold text-display-xl text-primary">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-secondary sm:text-xl">
            {subtitle}
          </p>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
            <a
              href={business.phoneHref}
              className="btn-primary text-base tabular px-6 py-3.5"
              aria-label={primaryLabel ?? `Call ${business.phone}`}
            >
              <Phone className="h-4 w-4" aria-hidden />
              {primaryLabel ?? `Call ${business.phone}`}
            </a>
            <Link href={secondaryHref} className="btn-secondary text-base px-6 py-3.5">
              {secondaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-6">
            <Stat label={`Years${city ? ` serving ${city}` : ""}`} value={`${business.yearsInBusiness}+`} />
            <Stat label="Google rating" value={`${business.rating.aggregate}★`} />
            <Stat label="Same-day service" value="✓" prefix={<Clock className="h-4 w-4 text-accent" aria-hidden />} />
          </dl>
        </div>

        <div className="lg:col-span-5">
          <RatingCard />
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, prefix }: { label: string; value: string; prefix?: React.ReactNode }) {
  return (
    <div className="animate-stat-reveal">
      <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">{label}</dt>
      <dd className="mt-1 flex items-center gap-1.5 font-display text-2xl font-bold text-primary tabular sm:text-3xl">
        {prefix}
        {value}
      </dd>
    </div>
  );
}

function RatingCard() {
  return (
    <div className="relative animate-fade-up">
      <div className="absolute -inset-4 rounded-3xl bg-cobalt-100/40 blur-2xl" aria-hidden />
      <div className="relative rounded-3xl border border-border bg-white shadow-lift">
        <div className="border-b border-border bg-navy-gradient p-6 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-300">
                Google Reviews
              </p>
              <p className="mt-1 font-display text-3xl font-bold text-white tabular">
                {business.rating.aggregate} <span className="text-lg text-white/60">/ 5</span>
              </p>
            </div>
            <span className="rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/15 tabular">
              {business.rating.count}+ reviews
            </span>
          </div>
          <div className="mt-3 flex items-center gap-2">
            <StarRow rating={business.rating.aggregate} size={18} />
            <span className="text-xs text-white/70">verified by Google</span>
          </div>
        </div>

        <div className="space-y-4 p-6">
          {[reviews.find((r) => r.id === "joyce-vickers"), reviews.find((r) => r.id === "chase-huntington")]
            .filter((r): r is NonNullable<typeof r> => Boolean(r))
            .map((r) => (
              <Quote key={r.id} text={r.text} name={r.name} meta={r.date} />
            ))}
        </div>
        <div className="border-t border-border p-5">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            Read all reviews
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

function Quote({ text, name, meta }: { text: string; name: string; meta?: string }) {
  return (
    <figure>
      <StarRow size={13} />
      <blockquote className="mt-2 text-sm leading-relaxed text-secondary line-clamp-3">
        “{text}”
      </blockquote>
      <figcaption className="mt-2 text-xs font-medium text-muted-foreground">
        — {name}{meta ? ` · ${meta}` : ""}
      </figcaption>
    </figure>
  );
}

function BackgroundGrid() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-0" aria-hidden>
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(15 23 42 / 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgb(15 23 42 / 0.04) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 80% 60% at 30% 20%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 60% at 30% 20%, black 30%, transparent 75%)",
        }}
      />
      <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-cobalt-200/40 blur-3xl" />
      <div className="absolute bottom-[-20%] left-[-10%] h-[380px] w-[380px] rounded-full bg-navy-100 blur-3xl" />
    </div>
  );
}

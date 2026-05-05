import type { Metadata } from "next";
import { ShieldCheck, Award, Users, Clock } from "lucide-react";
import { TrustStrip } from "@/components/TrustStrip";
import { CTABanner } from "@/components/CTABanner";
import { BrandStrip } from "@/components/BrandStrip";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "About Mac's Aire Service | Family-Owned HVAC Since 1983",
  description: `Two generations of HVAC technicians serving the Inland Empire. Owner Paul McCullough on what makes Mac's Aire Service different.`,
  alternates: { canonical: "/about" },
};

const values = [
  {
    Icon: ShieldCheck,
    title: "Honest diagnostics",
    text: "We tell you what's actually wrong. If a $40 capacitor will fix it, we won't quote you a $400 part. Two generations of repeat customers were not built on upsell.",
  },
  {
    Icon: Users,
    title: "Family-run",
    text: `${business.ownerName} is a second-generation HVAC technician — he learned the trade from his father and has been running Mac's Aire since 1983. This is a family business, not a private-equity rollup.`,
  },
  {
    Icon: Award,
    title: "Real expertise",
    text: "We work on residential, mobile homes, and light industrial. We service all major brands and stock parts for the systems other contractors don't see often.",
  },
  {
    Icon: Clock,
    title: "Long-term thinking",
    text: "We'd rather earn a customer for 20 years than maximize one ticket. That math has worked out fine for us — most of our calls now come from referrals.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-trust-gradient">
        <div className="container-page py-16 lg:py-24">
          <p className="eyebrow">About</p>
          <h1 className="mt-3 max-w-3xl font-display text-display-xl font-bold text-primary">
            Two generations of HVAC technicians, one family-run shop.
          </h1>
          <p className="prose-body mt-6 max-w-2xl text-lg">
            Mac&apos;s Aire Service has been the local HVAC company for the Inland Empire since {business.established}. Owner {business.ownerName} is a second-generation technician — he learned the trade from his dad, and he runs this business the way his dad did: show up, find the actual problem, charge a fair price, do the work right.
          </p>
        </div>
      </section>

      <TrustStrip />

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Owner</p>
            <h2 className="mt-3 font-display text-display-md font-bold text-primary">
              Paul McCullough
            </h2>
            <p className="mt-2 text-sm font-semibold text-accent">{business.ownerTitle}</p>
            <p className="prose-body mt-6">
              Paul has spent his entire working life in HVAC. He grew up around the trade, started swinging tools alongside his father as a teenager, and has been running Mac&apos;s Aire Service for {business.yearsInBusiness}+ years.
            </p>
            <p className="prose-body">
              His approach is simple: be honest about what&apos;s wrong, charge a fair price, do the work right the first time. That&apos;s the entire reason we&apos;ve never had to advertise our way out of a slow month.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {values.map(({ Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-border bg-white p-7 shadow-card">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cobalt-50 text-accent ring-1 ring-cobalt-100">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-primary">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-primary text-white">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">Credentials</p>
            <h2 className="mt-3 font-display text-display-md font-bold text-white">
              Licensed, bonded, and insured.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75">
              California requires HVAC contractors to hold a C-20 license. We hold ours, plus the HIC home-improvement license required for in-home work. Verify both with the CSLB before you hire any contractor.
            </p>
          </div>
          <ul className="grid gap-4">
            {business.licenses.map((l) => (
              <li
                key={l.number}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-300">
                  {l.state} License
                </p>
                <p className="mt-2 font-display text-lg font-bold text-white">{l.type}</p>
                <p className="mt-1 font-display text-2xl font-bold text-white tabular">#{l.number}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BrandStrip />

      <CTABanner />
    </>
  );
}

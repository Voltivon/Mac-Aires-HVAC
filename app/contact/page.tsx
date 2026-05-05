import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Contact Mac's Aire Service | Schedule HVAC Service",
  description: `Schedule HVAC service in San Bernardino and the Inland Empire. Call ${business.phone} or send a request online. Same-day service available.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-trust-gradient">
        <div className="container-page py-16 lg:py-20">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-3 max-w-3xl font-display text-display-xl font-bold text-primary">
            Let&apos;s get your HVAC sorted.
          </h1>
          <p className="prose-body mt-5 max-w-2xl text-lg">
            Call us, or fill out the form and we&apos;ll get back to you. For same-day service, calling is fastest.
          </p>
        </div>
      </section>

      <section className="container-page py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-navy-gradient p-7 text-white shadow-lift">
              <a href={business.phoneHref} className="flex items-center gap-3 group">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Phone className="h-5 w-5 text-cobalt-300" aria-hidden />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-cobalt-300">Call us</p>
                  <p className="mt-0.5 font-display text-2xl font-bold tabular group-hover:text-cobalt-300 transition-colors">
                    {business.phone}
                  </p>
                </div>
              </a>
              <a href={business.emailHref} className="mt-5 flex items-center gap-3">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Mail className="h-5 w-5 text-cobalt-300" aria-hidden />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-cobalt-300">Email</p>
                  <p className="mt-0.5 font-display text-base font-semibold">{business.email}</p>
                </div>
              </a>
              <div className="mt-5 flex items-start gap-3">
                <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <MapPin className="h-5 w-5 text-cobalt-300" aria-hidden />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-cobalt-300">Shop</p>
                  <p className="mt-0.5 font-display text-base font-semibold leading-snug">
                    {business.address.formatted}
                  </p>
                </div>
              </div>
              <div className="mt-5 flex items-start gap-3">
                <span className="grid h-12 w-12 flex-shrink-0 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
                  <Clock className="h-5 w-5 text-cobalt-300" aria-hidden />
                </span>
                <div className="text-sm">
                  <p className="text-xs uppercase tracking-[0.18em] text-cobalt-300">Hours</p>
                  <p className="mt-0.5 font-semibold leading-snug">{business.hours.weekday}</p>
                  <p className="leading-snug text-white/75">{business.hours.saturday}</p>
                  <p className="leading-snug text-white/55">{business.hours.sunday}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white shadow-card">
              <iframe
                title={`Map of ${business.name} in ${business.address.city}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(business.address.formatted)}&z=15&output=embed`}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0 }}
                aria-label={`Map showing ${business.name} at ${business.address.formatted}`}
              />
              <a
                href={business.googleProfile.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block border-t border-border bg-white px-5 py-3 text-sm font-semibold text-accent hover:text-accent-hover hover:bg-muted/40"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}

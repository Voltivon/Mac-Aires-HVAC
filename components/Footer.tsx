import Link from "next/link";
import { Phone, Mail, MapPin, ShieldCheck, Facebook } from "lucide-react";
import { business } from "@/lib/business";
import { services } from "@/lib/services";
import { serviceAreas } from "@/lib/serviceAreas";

export function Footer() {
  return (
    <footer className="mt-24 bg-primary pb-24 pt-16 text-white/85 lg:pb-16">
      <div className="container-page grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-cobalt-700/30 ring-1 ring-cobalt-400/30">
              <ShieldCheck className="h-5 w-5 text-cobalt-300" aria-hidden />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">{business.name}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-cobalt-300">Since {business.established}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {business.shortDescription}
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={business.phoneHref} className="flex items-center gap-2.5 text-white hover:text-cobalt-300 transition-colors">
              <Phone className="h-4 w-4 text-cobalt-300" aria-hidden />
              <span className="tabular font-semibold">{business.phone}</span>
            </a>
            <a href={business.emailHref} className="flex items-center gap-2.5 hover:text-white transition-colors">
              <Mail className="h-4 w-4 text-cobalt-300" aria-hidden />
              <span>{business.email}</span>
            </a>
            <p className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-cobalt-300" aria-hidden />
              <span>{business.address.formatted}</span>
            </p>
          </div>
          <a
            href={business.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 hover:bg-white/10 transition-colors"
          >
            <Facebook className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white transition-colors">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">Service Area</h3>
          <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-sm">
            {serviceAreas.map((a) => (
              <li key={a.slug}>
                <Link href={`/service-area/${a.slug}`} className="hover:text-white transition-colors">
                  {a.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt-300">Company</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/reviews" className="hover:text-white">Reviews</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="container-page mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center">
        <p className="tabular">
          © {new Date().getFullYear()} {business.name}. CA Lic #{business.licenses[0].number} · {business.licenses[1].number}
        </p>
        <p>
          Serving the Inland Empire since {business.established}.
        </p>
      </div>
    </footer>
  );
}

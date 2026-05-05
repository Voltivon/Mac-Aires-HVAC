import { Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { business } from "@/lib/business";

export function TopBar() {
  return (
    <div className="hidden border-b border-border bg-primary text-white/90 lg:block">
      <div className="container-page flex items-center justify-between py-2 text-xs">
        <div className="flex items-center gap-5 tabular">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-cobalt-400" aria-hidden />
            CA Lic #{business.licenses[0].number} · C-20 HIC
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-cobalt-400" aria-hidden />
            {business.hours.weekday}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-cobalt-400" aria-hidden />
            {business.address.city}, {business.address.region}
          </span>
        </div>
        <a
          href={business.phoneHref}
          className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-cobalt-300 transition-colors"
          aria-label={`Call ${business.name} at ${business.phone}`}
        >
          <Phone className="h-3.5 w-3.5" aria-hidden />
          <span className="tabular">{business.phone}</span>
        </a>
      </div>
    </div>
  );
}

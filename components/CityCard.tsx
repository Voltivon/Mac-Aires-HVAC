import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import type { ServiceArea } from "@/lib/serviceAreas";

export function CityCard({ area }: { area: ServiceArea }) {
  return (
    <Link
      href={`/service-area/${area.slug}`}
      className="group flex items-center justify-between rounded-2xl border border-border bg-white p-5 shadow-card transition-all duration-300 ease-trust hover:-translate-y-0.5 hover:shadow-lift hover:border-accent/30"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-xl bg-cobalt-50 text-accent ring-1 ring-cobalt-100">
          <MapPin className="h-4.5 w-4.5" aria-hidden />
        </span>
        <div>
          <p className="font-display text-base font-bold text-primary leading-tight">
            {area.city}, {area.state}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground tabular">
            {area.zipCodes.slice(0, 3).join(" · ")}
          </p>
        </div>
      </div>
      <ArrowRight
        className="h-4 w-4 text-muted-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
        aria-hidden
      />
    </Link>
  );
}

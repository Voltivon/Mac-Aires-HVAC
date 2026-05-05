import Link from "next/link";
import { Snowflake, Flame, Wrench, ShieldCheck, Home, ArrowRight } from "lucide-react";
import type { Service } from "@/lib/services";

const iconMap = { Snowflake, Flame, Wrench, ShieldCheck, Home };

export function ServiceCard({ service, featured }: { service: Service; featured?: boolean }) {
  const Icon = iconMap[service.iconName];
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white p-7 shadow-card transition-all duration-300 ease-trust hover:-translate-y-0.5 hover:shadow-lift hover:border-accent/30"
    >
      {featured && (
        <span className="absolute right-5 top-5 badge-accent">
          Most requested
        </span>
      )}
      <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-gradient text-white shadow-card transition-transform duration-300 group-hover:scale-105">
        <Icon className="h-6 w-6" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-xl font-bold text-primary tracking-tight">
        {service.shortTitle}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-secondary">{service.oneLiner}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
        Explore service
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

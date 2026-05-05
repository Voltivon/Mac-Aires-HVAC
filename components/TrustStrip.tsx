import { ShieldCheck, Users, BadgeCheck, ThumbsUp } from "lucide-react";
import { business } from "@/lib/business";

const items = [
  { Icon: ShieldCheck, label: "Licensed C-20", sub: `CA Lic #${business.licenses[0].number}` },
  { Icon: Users, label: "Family-owned", sub: `Since ${business.established}` },
  { Icon: BadgeCheck, label: "Honest pricing", sub: "Quotes before work" },
  { Icon: ThumbsUp, label: `${business.rating.aggregate}★ rated`, sub: `${business.rating.count}+ Google reviews` },
];

export function TrustStrip() {
  return (
    <section aria-label="Trust signals" className="border-y border-border bg-white">
      <div className="container-page grid grid-cols-2 gap-6 py-8 sm:py-10 lg:grid-cols-4">
        {items.map(({ Icon, label, sub }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="grid h-11 w-11 flex-shrink-0 place-items-center rounded-xl bg-cobalt-50 ring-1 ring-cobalt-100">
              <Icon className="h-5 w-5 text-accent" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold leading-tight text-primary">{label}</p>
              <p className="text-xs text-muted-foreground tabular">{sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

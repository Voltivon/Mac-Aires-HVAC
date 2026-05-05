import { business } from "@/lib/business";

export function BrandStrip() {
  return (
    <section aria-label="Brands we install and service" className="border-y border-border bg-muted/40">
      <div className="container-page py-10">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Authorized service for the brands homeowners trust
        </p>
        <div className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {business.brandPartners.map((b) => (
            <div key={b.name} className="flex flex-col items-center justify-center text-center">
              <p className="font-display text-2xl font-bold tracking-tight text-primary">
                {b.name}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground italic">{b.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

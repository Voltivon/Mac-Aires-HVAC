import { StarRow } from "@/components/StarRow";
import { ExpandableQuote } from "@/components/ExpandableQuote";
import type { Review } from "@/lib/testimonials";

// Backwards-compatible legacy type — kept so any existing usages don't break.
export type Testimonial = {
  text: string;
  name: string;
  location?: string;
  service?: string;
  rating?: number;
  verified?: boolean;
};

type Props = {
  t?: Testimonial;
  review?: Review;
  featured?: boolean;
};

export function TestimonialCard({ t, review, featured }: Props) {
  const r = review
    ? {
        text: review.text,
        name: review.name,
        meta: review.reviewerNote,
        service: review.service,
        location: review.location,
        date: review.date,
        rating: review.rating,
        source: review.source,
      }
    : t
    ? {
        text: t.text,
        name: t.name,
        meta: undefined as string | undefined,
        service: t.service,
        location: t.location,
        date: undefined as string | undefined,
        rating: t.rating ?? 5,
        source: t.verified ? ("Google" as const) : undefined,
      }
    : null;

  if (!r) return null;

  const initials = r.name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <figure
      className={`flex h-full flex-col rounded-2xl border bg-white p-7 shadow-card ${
        featured ? "border-accent/30 ring-1 ring-accent/10 lg:p-8" : "border-border"
      }`}
    >
      <div className="flex items-center justify-between">
        <StarRow rating={r.rating ?? 5} size={15} />
        {r.source === "Google" && (
          <span className="badge-trust">
            <GoogleGlyph className="h-3 w-3" />
            Verified · Google
          </span>
        )}
      </div>
      <ExpandableQuote
        text={r.text}
        className={`mt-4 flex-1 leading-relaxed text-secondary ${
          featured ? "text-base sm:text-[17px]" : "text-base"
        }`}
      />
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
        <span
          aria-hidden
          className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full bg-cobalt-50 text-sm font-bold text-accent ring-1 ring-cobalt-100 tabular"
        >
          {initials}
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-bold text-primary leading-tight">{r.name}</p>
          <p className="mt-0.5 text-xs text-muted-foreground leading-snug">
            {[r.meta, r.location, r.service, r.date].filter(Boolean).join(" · ")}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

function GoogleGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M21.6 12.227c0-.709-.064-1.39-.182-2.045H12v3.868h5.382a4.6 4.6 0 0 1-1.995 3.018v2.51h3.232c1.891-1.74 2.981-4.305 2.981-7.351z"
        fill="#4285F4"
      />
      <path
        d="M12 22c2.7 0 4.964-.895 6.619-2.422l-3.232-2.51c-.895.6-2.04.954-3.387.954-2.604 0-4.81-1.76-5.598-4.123H3.064v2.59A9.996 9.996 0 0 0 12 22z"
        fill="#34A853"
      />
      <path
        d="M6.402 13.9A5.99 5.99 0 0 1 6.09 12c0-.659.114-1.3.312-1.9V7.51H3.064A9.996 9.996 0 0 0 2 12c0 1.614.386 3.14 1.064 4.49l3.338-2.59z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.977c1.468 0 2.786.505 3.823 1.496l2.868-2.868C16.96 2.99 14.696 2 12 2A9.996 9.996 0 0 0 3.064 7.51l3.338 2.59C7.19 7.737 9.396 5.977 12 5.977z"
        fill="#EA4335"
      />
    </svg>
  );
}

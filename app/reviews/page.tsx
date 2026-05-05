import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { TestimonialCard } from "@/components/TestimonialCard";
import { CTABanner } from "@/components/CTABanner";
import { StarRow } from "@/components/StarRow";
import { business } from "@/lib/business";
import { reviews } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Customer Reviews | Mac's Aire Service",
  description: `${business.rating.aggregate}-star customer reviews of Mac's Aire Service. Real Google reviews from neighbors across the Inland Empire.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <section className="bg-trust-gradient">
        <div className="container-page py-16 lg:py-20">
          <p className="eyebrow">Reviews</p>
          <h1 className="mt-3 max-w-3xl font-display text-display-xl font-bold text-primary">
            {business.rating.aggregate} stars from {business.rating.count}+ neighbors.
          </h1>
          <div className="mt-6 flex items-center gap-3">
            <StarRow rating={business.rating.aggregate} size={22} />
            <span className="text-base font-semibold text-secondary tabular">
              {business.rating.aggregate} / 5 average on Google
            </span>
          </div>
          <p className="prose-body mt-5 max-w-2xl text-lg">
            Two generations of repeat customers across San Bernardino, Highland, Redlands, Fontana, Rialto, Yucaipa, Colton, and Grand Terrace. We let the work speak for us.
          </p>
          <a
            href={business.social.google}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
          >
            See all reviews on Google
            <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          </a>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <TestimonialCard key={r.id} review={r} featured={i === 0} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

import type { Metadata } from "next";
import { CityCard } from "@/components/CityCard";
import { CTABanner } from "@/components/CTABanner";
import { serviceAreas } from "@/lib/serviceAreas";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Service Area | Inland Empire HVAC",
  description: `Mac's Aire Service covers 8 cities across the Inland Empire: ${serviceAreas.map((a) => a.city).join(", ")}. Family-owned since ${business.established}.`,
  alternates: { canonical: "/service-area" },
};

export default function ServiceAreaIndex() {
  return (
    <>
      <section className="bg-trust-gradient">
        <div className="container-page py-16 lg:py-24">
          <p className="eyebrow">Service area</p>
          <h1 className="mt-3 font-display text-display-xl font-bold text-primary max-w-3xl">
            8 Inland Empire cities, one local family-owned shop.
          </h1>
          <p className="prose-body mt-6 max-w-2xl text-lg">
            Our shop is in San Bernardino. Most service calls in our area are within 15 minutes of our door — and we&apos;ve been driving them for {business.yearsInBusiness}+ years.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {serviceAreas.map((a) => (
              <CityCard key={a.slug} area={a} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

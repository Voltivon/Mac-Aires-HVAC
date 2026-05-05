import { business } from "@/lib/business";
import type { ServiceArea } from "@/lib/serviceAreas";

export function ServiceAreaSchema({ area }: { area: ServiceArea }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: `${business.name} — ${area.city}`,
    description: `HVAC repair, installation, and maintenance in ${area.city}, CA. ${business.shortDescription}`,
    url: `${business.url}/service-area/${area.slug}`,
    telephone: business.phoneE164,
    image: `${business.url}/og-default.jpg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: business.address.country,
    },
    areaServed: {
      "@type": "City",
      name: area.city,
      address: { "@type": "PostalAddress", addressRegion: area.state, addressCountry: "US" },
      geo: {
        "@type": "GeoCoordinates",
        latitude: area.geo.latitude,
        longitude: area.geo.longitude,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.aggregate,
      reviewCount: business.rating.count,
    },
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

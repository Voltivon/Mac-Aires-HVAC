import { business } from "@/lib/business";
import { serviceAreas } from "@/lib/serviceAreas";

export function LocalBusinessSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "@id": `${business.url}#business`,
    name: business.name,
    description: business.shortDescription,
    url: business.url,
    telephone: business.phoneE164,
    email: business.email,
    foundingDate: String(business.established),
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
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.hours.schema.weekdays.days,
        opens: business.hours.schema.weekdays.opens,
        closes: business.hours.schema.weekdays.closes,
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.hours.schema.saturday.days,
        opens: business.hours.schema.saturday.opens,
        closes: business.hours.schema.saturday.closes,
      },
    ],
    areaServed: serviceAreas.map((a) => ({
      "@type": "City",
      name: a.city,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: a.county,
      },
    })),
    identifier: business.licenses.map((l) => ({
      "@type": "PropertyValue",
      propertyID: `${l.state} ${l.type} License`,
      value: l.number,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: business.rating.aggregate,
      reviewCount: business.rating.count,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [business.social.facebook, business.social.google, business.social.yelp],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

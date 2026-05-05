export type ServiceArea = {
  slug: string;
  city: string;
  county: string;
  state: "CA";
  zipCodes: string[];
  primaryKeyword: string;
  metaTitle: string;
  metaDescription: string;
  hero: string;
  intro: string;
  localContext: string;
  landmarks: string[];
  geo: { latitude: number; longitude: number };
};

export const serviceAreas: ServiceArea[] = [
  {
    slug: "san-bernardino",
    city: "San Bernardino",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92401", "92404", "92405", "92408", "92410", "92411"],
    primaryKeyword: "ac repair san bernardino",
    metaTitle: "AC Repair San Bernardino, CA | Mac's Aire Service Since 1983",
    metaDescription:
      "Local San Bernardino AC and heating repair since 1983. Family-owned, licensed C-20 contractor. Same-day service. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in San Bernardino, CA",
    intro:
      "Our shop is in San Bernardino, and most of our customers live within 15 minutes of our door. We've been the neighborhood HVAC company since 1983.",
    localContext:
      "San Bernardino summers run 95–105°F for weeks at a stretch and the inland heat cooks underperforming AC systems. We know the housing stock — from the ranch homes off Waterman to the mid-century neighborhoods near Cal State San Bernardino — and the equipment that holds up here.",
    landmarks: ["Cal State San Bernardino", "Inland Center", "Arrowhead Regional Medical Center"],
    geo: { latitude: 34.1083, longitude: -117.2898 },
  },
  {
    slug: "highland",
    city: "Highland",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92346"],
    primaryKeyword: "ac repair highland ca",
    metaTitle: "AC Repair Highland, CA | Mac's Aire Service",
    metaDescription:
      "Highland AC and heating repair from a family-owned local HVAC company since 1983. Licensed C-20. Same-day service. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Highland, CA",
    intro:
      "Highland is a 10-minute drive from our shop and a regular stop on our route. We service the foothill neighborhoods, East Highlands Ranch, and Greenspot.",
    localContext:
      "Highland's foothill location means hotter afternoon sun on south-facing exposures and big swings between day and night. We size and tune systems for the actual load — not a generic Inland Empire average.",
    landmarks: ["East Highlands Ranch", "Highland Community Park", "San Manuel Casino"],
    geo: { latitude: 34.1284, longitude: -117.2086 },
  },
  {
    slug: "redlands",
    city: "Redlands",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92373", "92374"],
    primaryKeyword: "ac repair redlands",
    metaTitle: "AC Repair Redlands, CA | Mac's Aire Service Since 1983",
    metaDescription:
      "Redlands HVAC repair, install, and tune-ups. Family-owned since 1983, licensed C-20 contractor. Honest pricing. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Redlands, CA",
    intro:
      "Redlands has a beautiful mix of historic homes and newer subdivisions, and the HVAC needs are very different between them. We service both.",
    localContext:
      "The historic Redlands homes north of downtown often have older ductwork and tight installation footprints. Newer developments south of the 10 are mostly conventional residential systems. We know the difference and bring the right tools.",
    landmarks: ["University of Redlands", "Kimberly Crest", "Redlands Bowl"],
    geo: { latitude: 34.0556, longitude: -117.1825 },
  },
  {
    slug: "fontana",
    city: "Fontana",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92335", "92336", "92337"],
    primaryKeyword: "ac repair fontana",
    metaTitle: "AC Repair Fontana, CA | Mac's Aire Service",
    metaDescription:
      "Fontana AC and heating repair from a local family-owned HVAC company. Licensed C-20 since 1983. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Fontana, CA",
    intro:
      "Fontana's mix of older neighborhoods and large new developments means we see everything from 40-year-old package units to high-end variable-speed systems.",
    localContext:
      "Fontana runs hot — the 210/15 corridor traps heat — and AC systems work hard here. We size for the climate, not the spec sheet.",
    landmarks: ["Auto Club Speedway", "Jurupa Hills", "Sierra Lakes"],
    geo: { latitude: 34.0922, longitude: -117.435 },
  },
  {
    slug: "rialto",
    city: "Rialto",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92376", "92377"],
    primaryKeyword: "ac repair rialto",
    metaTitle: "AC Repair Rialto, CA | Mac's Aire Service",
    metaDescription:
      "Rialto HVAC repair and installation. Local family-owned shop since 1983, licensed C-20 contractor. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Rialto, CA",
    intro:
      "Rialto is a 10-minute drive from our shop and one of our regular service areas. We've been working in Rialto neighborhoods for over 38 years.",
    localContext:
      "Rialto sits in the warm core of the Inland Empire. Most of the housing stock is residential single-family, and we keep parts on hand for the most common systems in this market.",
    landmarks: ["Rialto Civic Center", "Renaissance Marketplace", "Frisbie Park"],
    geo: { latitude: 34.1064, longitude: -117.3703 },
  },
  {
    slug: "yucaipa",
    city: "Yucaipa",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92399"],
    primaryKeyword: "ac repair yucaipa",
    metaTitle: "AC Repair Yucaipa, CA | Mac's Aire Service",
    metaDescription:
      "Yucaipa AC and heating repair from Mac's Aire Service. Family-owned since 1983, licensed C-20. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Yucaipa, CA",
    intro:
      "Yucaipa's elevation gives it cooler nights than the valley floor — but the summer afternoons still demand a working AC.",
    localContext:
      "Yucaipa's terrain and slightly higher elevation change the load calculation a bit compared to San Bernardino proper. We adjust accordingly.",
    landmarks: ["Yucaipa Regional Park", "Crafton Hills College", "Oak Glen"],
    geo: { latitude: 34.0336, longitude: -117.0431 },
  },
  {
    slug: "colton",
    city: "Colton",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92324"],
    primaryKeyword: "ac repair colton",
    metaTitle: "AC Repair Colton, CA | Mac's Aire Service",
    metaDescription:
      "Colton HVAC service and repair. Family-owned local shop since 1983, licensed C-20. Same-day service. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Colton, CA",
    intro:
      "Colton is right next door to our San Bernardino shop. We service residential, mobile homes, and small commercial in the area.",
    localContext:
      "Colton has a strong mix of mobile-home parks and traditional single-family neighborhoods. We service both, with the parts knowledge to back it up.",
    landmarks: ["Hutton Centre", "Fleming Park", "Cooley Ranch"],
    geo: { latitude: 34.0739, longitude: -117.3136 },
  },
  {
    slug: "grand-terrace",
    city: "Grand Terrace",
    county: "San Bernardino County",
    state: "CA",
    zipCodes: ["92313"],
    primaryKeyword: "ac repair grand terrace",
    metaTitle: "AC Repair Grand Terrace, CA | Mac's Aire Service",
    metaDescription:
      "Grand Terrace HVAC repair and installation. Local family-owned company since 1983, licensed C-20. Call 909-862-4468.",
    hero: "AC Repair & Heating Service in Grand Terrace, CA",
    intro:
      "Grand Terrace is a small community we've served for decades. Local shops know each other — we work hard to be the one your neighbor recommends.",
    localContext:
      "Grand Terrace's hilltop neighborhoods get strong afternoon sun. We make sure systems are sized for that, not for a flat-lot average.",
    landmarks: ["Blue Mountain", "Grand Terrace Civic Center", "Pico Park"],
    geo: { latitude: 34.0339, longitude: -117.3136 },
  },
];

export const getServiceArea = (slug: string) => serviceAreas.find((a) => a.slug === slug);

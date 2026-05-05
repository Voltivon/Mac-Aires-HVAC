// Verified against Google Business Profile via DataForSEO on 2026-05-05
// CID: 5525420370239391840 · Place ID: ChIJ63tliK5Uw4ARYIjTQo08rkw
const ESTABLISHED = 1983;

export const business = {
  name: "Mac's Aire Service",
  legalName: "Mac's Aire Service",
  tagline: "Honest, reliable HVAC service since 1983.",
  shortDescription:
    "Family-owned heating and air conditioning repair, installation, and maintenance serving the Inland Empire.",
  yearsInBusiness: new Date().getFullYear() - ESTABLISHED,
  established: ESTABLISHED,
  ownerName: "Paul McCullough",
  ownerTitle: "Owner & Second-Generation HVAC Technician",
  phone: "909-862-4468",
  phoneE164: "+19098624468",
  phoneHref: "tel:+19098624468",
  email: "macsaireservice@verizon.net",
  emailHref: "mailto:macsaireservice@verizon.net",
  address: {
    street: "24992 E 5th St, Ste B",
    city: "San Bernardino",
    region: "CA",
    postalCode: "92410",
    country: "US",
    formatted: "24992 E 5th St, Ste B, San Bernardino, CA 92410",
  },
  geo: {
    latitude: 34.109,
    longitude: -117.259,
  },
  licenses: [
    { type: "C-20 HVAC Contractor", number: "878306", state: "CA" },
    { type: "HIC Home Improvement", number: "C-20 HIC441003", state: "CA" },
  ],
  hours: {
    weekday: "Mon–Fri 8:30 AM – 5:00 PM",
    saturday: "Sat 8:30 AM – 1:00 PM",
    sunday: "Sun: Closed",
    schema: {
      weekdays: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "17:00" },
      saturday: { days: ["Saturday"], opens: "08:30", closes: "13:00" },
    },
  },
  rating: {
    aggregate: 4.7,
    count: 34,
    source: "Google",
    distribution: { 5: 30, 4: 1, 3: 1, 2: 0, 1: 2 },
    // Most-mentioned topics in actual reviews (DataForSEO place_topics)
    topics: ["pricing", "job", "nice technicians", "recommendation", "warranty"],
  },
  googleProfile: {
    cid: "5525420370239391840",
    placeId: "ChIJ63tliK5Uw4ARYIjTQo08rkw",
    mapsUrl: "https://www.google.com/maps?cid=5525420370239391840&hl=en&gl=US",
  },
  social: {
    facebook: "https://www.facebook.com/macsaireservice",
    google: "https://www.google.com/maps?cid=5525420370239391840&hl=en&gl=US",
    yelp: "https://www.yelp.com/biz/macs-aire-service-san-bernardino",
  },
  brandPartners: [
    { name: "Goodman", tagline: "Thank goodness for Goodman" },
    { name: "Carrier", tagline: "Turn to the experts" },
    { name: "TempStar", tagline: "Heating and Cooling Products" },
    { name: "Coleman", tagline: "Heating · Air Conditioning" },
  ],
  url: "https://macsaireservice.com",
} as const;

export type Business = typeof business;

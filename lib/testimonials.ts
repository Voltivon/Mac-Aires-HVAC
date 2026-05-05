// Real Google reviews captured 2026-05-05 from the Mac's Aire Service Google
// Business Profile (CID 5525420370239391840). Reviewer names are public, as
// posted to Google. Wording preserved verbatim except for the noted truncation.

export type Review = {
  id: string;
  text: string;
  name: string;
  reviewerNote?: string; // e.g. "Local Guide · 16 reviews"
  service?: string;
  location?: string;
  date: string; // human-readable, as shown on Google
  rating: 1 | 2 | 3 | 4 | 5;
  source: "Google";
  featured?: boolean; // surface in hero / home strip
};

export const reviews: Review[] = [
  {
    id: "james-ernst",
    text:
      "We are in the process of selling our home and, during the buyer's inspection, the AC did not turn on. So, we found a company with excellent reviews on Yelp. When all was said and done, they quoted a cost of just over $7K to repair only the \"absolutely necessary\" components. At that cost, they made a very convincing presentation that we would be money ahead to replace the entire AC system for just over $13K. Fortunately, we spoke to our realtor and she recommended we get a second opinion with Mac's Aire Service. Today Mac's Aire Service came out and was able to repair the system for $200.",
    name: "James Ernst",
    reviewerNote: "7 reviews · 3 photos",
    service: "AC Repair",
    date: "2 years ago",
    rating: 5,
    source: "Google",
    featured: true,
  },
  {
    id: "linda-auzenne",
    text:
      "Using Mac's Aire for several yrs now, I've been so satisfied with this great local business. Whether it's a problem with cooling, tune-up for fall/winter or spring/summer, Mac's Aire 'servicemen' are prompt…",
    name: "Linda Auzenne",
    reviewerNote: "Local Guide · 51 reviews",
    service: "AC & Heating Maintenance",
    date: "a year ago",
    rating: 5,
    source: "Google",
    featured: true,
  },
  {
    id: "james-local-guide",
    text:
      "They checked, and the AC is working well. Dave and another technician are super nice, and the price is so reasonable, too. Thank you so much, Mac's Aire Service. Appreciate it for everything. You are the best!!! I want to recommend this company to everyone.",
    name: "James",
    reviewerNote: "Local Guide · 16 reviews · 6 photos",
    service: "AC Repair",
    date: "2 years ago",
    rating: 5,
    source: "Google",
    featured: true,
  },
  {
    id: "chase-huntington",
    text:
      "Paul at Mac's Aire was very helpful in getting my unit repaired quickly and effectively. His team is professional — rates are excellent and always on time. If you have HVAC needs — Mac's Aire is who you need!",
    name: "Chase Huntington",
    reviewerNote: "3 reviews",
    service: "HVAC Repair",
    date: "2 years ago",
    rating: 5,
    source: "Google",
    featured: true,
  },
  {
    id: "joyce-vickers",
    text:
      "Mac's Aire Service is the Best, their service charge the lowest, they are local so we are helping our neighbor when we call them. They research complicated problems and fix them. I am so thankful I found them. I certainly will use them from now on.",
    name: "Joyce Vickers",
    reviewerNote: "3 reviews",
    service: "HVAC Service",
    date: "2 years ago",
    rating: 5,
    source: "Google",
    featured: true,
  },
];

export const featuredReviews = reviews.filter((r) => r.featured);

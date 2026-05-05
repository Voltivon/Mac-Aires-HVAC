export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  iconName: "Snowflake" | "Flame" | "Wrench" | "ShieldCheck" | "Home";
  heroSubhead: string;
  oneLiner: string;
  bullets: string[];
  body: {
    intro: string;
    sections: { heading: string; paragraphs: string[] }[];
  };
  faq: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "air-conditioning",
    title: "Air Conditioning Repair, Installation & Service",
    shortTitle: "Air Conditioning",
    metaTitle: "Air Conditioning Repair San Bernardino | Mac's Aire Service",
    metaDescription:
      "Fast AC repair, installation, and maintenance in San Bernardino since 1983. Licensed C-20 HVAC contractor. Call 909-862-4468 — locally owned.",
    primaryKeyword: "air conditioning repair san bernardino",
    secondaryKeywords: ["ac repair san bernardino", "ac installation", "central air repair"],
    iconName: "Snowflake",
    heroSubhead:
      "From quick fixes on a 100° afternoon to full system replacements, our technicians get your home cool again — without the upsell.",
    oneLiner:
      "Don't get beat by the heat. Trust your home's climate to the AC repair and installation specialists at Mac's Aire Service.",
    bullets: [
      "Same-day diagnostics on most calls",
      "Honest flat-rate pricing — no surprise add-ons",
      "All major brands: Goodman, Carrier, TempStar, Coleman",
      "Residential, mobile homes, and light industrial",
    ],
    body: {
      intro:
        "Inland Empire summers are not gentle. When your AC quits, the inside of your house climbs from comfortable to dangerous in a matter of hours. Mac's Aire Service has been keeping San Bernardino-area families cool since 1983, and we treat every service call like it's our own home — because for two generations of McCulloughs, this work is personal.",
      sections: [
        {
          heading: "Air conditioning repair",
          paragraphs: [
            "Most repair calls fall into a handful of common failures: refrigerant leaks, capacitor or contactor failure, frozen coils, blower motor issues, drainage clogs, or a thermostat that's lost the plot. We diagnose the actual root cause before we quote — no guessing, no parts shotgunning.",
            "If a repair makes more sense than a replacement, we'll tell you. If your unit is at the end of its life, we'll lay out what a new system actually costs and how much it would save you on next month's bill. Your call.",
          ],
        },
        {
          heading: "AC installation & replacement",
          paragraphs: [
            "We install Goodman, Carrier, TempStar, and Coleman residential systems, sized properly for your home's actual square footage, ductwork, and insulation. Oversized AC short-cycles and humidifies poorly. Undersized AC runs constantly and burns out early. We do load calculations so you get the unit you actually need.",
            "Every install includes a full system check-out, refrigerant charge verification, and a walkthrough of your new thermostat before we leave.",
          ],
        },
        {
          heading: "Maintenance & tune-ups",
          paragraphs: [
            "Annual maintenance is the cheapest insurance you can buy on an HVAC system. A 45-minute tune-up before cooling season catches the dying capacitor that would have stranded you in August, cleans the coils so the system isn't working twice as hard, and verifies the refrigerant charge is where it needs to be.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "How fast can you come out for an AC repair in San Bernardino?",
        a: "We aim for same-day service on most repair calls, especially during cooling season. Call 909-862-4468 and we'll give you an honest ETA — not a four-hour window.",
      },
      {
        q: "Should I repair my old AC or replace it?",
        a: "If your system is over 15 years old and the repair quote is more than half the cost of a new unit, replacement usually wins on a 5-year cost basis. We'll show you both numbers and let you decide.",
      },
      {
        q: "Do you service mobile homes?",
        a: "Yes. Mobile-home HVAC has unique requirements — duct sizing, package units, and electrical limits — and we've worked on them for over 38 years.",
      },
      {
        q: "What brands do you install?",
        a: "Goodman, Carrier, TempStar, and Coleman are our primary lines. We can also service most other major brands.",
      },
    ],
  },
  {
    slug: "heating",
    title: "Heating & Furnace Repair",
    shortTitle: "Heating",
    metaTitle: "Heating Repair San Bernardino | Furnace Service | Mac's Aire",
    metaDescription:
      "Heating and furnace repair in San Bernardino since 1983. Same-day service, honest pricing, all makes and models. Call 909-862-4468.",
    primaryKeyword: "heating repair san bernardino",
    secondaryKeywords: ["furnace repair san bernardino", "heater not working", "gas furnace service"],
    iconName: "Flame",
    heroSubhead:
      "When the temperature drops, you need heat — not a sales pitch. We get furnaces running again, the right way, the first time.",
    oneLiner:
      "For more than two generations, our heating service and repair specialists have kept families like yours warm. Let our honest, reliable company work for you, too.",
    bullets: [
      "Furnace repair, replacement, and tune-ups",
      "Forced-air, gas, and electric heating systems",
      "Carbon monoxide and combustion safety checks",
      "All makes and models",
    ],
    body: {
      intro:
        "Inland Empire winters can drop into the 30s overnight. A furnace that won't light is more than an inconvenience — it's a safety problem. We diagnose heating failures fast, explain what's actually wrong, and quote the repair before we touch anything.",
      sections: [
        {
          heading: "Furnace repair",
          paragraphs: [
            "Common furnace failures we fix: dirty flame sensors, failed igniters, cracked heat exchangers, draft inducer motors, gas valve issues, and thermostats. Every furnace repair includes a combustion safety check — we don't leave a unit running until we're confident it's safe.",
            "Cracked heat exchangers are the one repair we will not work around. If we find one, we'll show you the crack with a camera and explain why the unit needs to be replaced before it puts carbon monoxide in your home.",
          ],
        },
        {
          heading: "Furnace installation",
          paragraphs: [
            "When it's time for a new furnace, we'll size it for your home and install it to current code. Goodman, Carrier, TempStar, and Coleman residential lines, with high-efficiency options that pay back fast on Inland Empire winter gas bills.",
          ],
        },
        {
          heading: "Heating maintenance",
          paragraphs: [
            "An annual furnace tune-up before winter catches the small problems that become big ones at 11 PM in January. We clean the burners, verify the gas pressure, test the safety switches, and check the heat exchanger.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "Why won't my furnace turn on?",
        a: "Most common causes are a tripped breaker, a dirty flame sensor, a failed igniter, or a thermostat issue. We can usually diagnose it in under 30 minutes once we're on-site.",
      },
      {
        q: "How often should I service my furnace?",
        a: "Annually, ideally in early fall before you need it. A tune-up costs a fraction of an emergency call.",
      },
      {
        q: "Is my furnace safe?",
        a: "If you smell gas, hear unusual sounds, or have soot around the unit, shut it off and call us. Carbon monoxide leaks are silent and serious — we test for them on every service call.",
      },
    ],
  },
  {
    slug: "installation",
    title: "HVAC System Installation & Replacement",
    shortTitle: "Installation",
    metaTitle: "HVAC Installation San Bernardino | New AC & Furnace | Mac's Aire",
    metaDescription:
      "New HVAC system installation in San Bernardino. Properly sized, code-compliant, fully warranted. Call 909-862-4468 for a no-pressure quote.",
    primaryKeyword: "hvac installation san bernardino",
    secondaryKeywords: ["new ac installation", "furnace replacement", "hvac replacement"],
    iconName: "Wrench",
    heroSubhead:
      "Replacing an HVAC system is a 15–20 year decision. We size it right, install it right, and stand behind it.",
    oneLiner:
      "Every install starts with a real load calculation — not a glance at your old unit. The right-sized system runs less, costs less, and lasts longer.",
    bullets: [
      "Manual J load calculations on every install",
      "AC, heat pump, furnace, and full system replacements",
      "Code-compliant installs with permits when required",
      "Manufacturer warranties + our workmanship guarantee",
    ],
    body: {
      intro:
        "The cheapest install is rarely the best deal. An undersized system runs constantly and burns out in 8 years. An oversized one short-cycles, fails to dehumidify, and costs you on every utility bill. We do the math up front so you get the system that actually fits your house.",
      sections: [
        {
          heading: "What a proper install looks like",
          paragraphs: [
            "A proper HVAC install starts with a Manual J load calculation that accounts for your home's square footage, insulation, window orientation, and ductwork. From there we recommend equipment that matches the load — not the unit we have most of in the truck.",
            "On install day, we protect your floors and finishes, set the new equipment, run new line sets if needed, charge the system to the manufacturer's specification, verify static pressure, and walk you through the new thermostat. We test every install before we leave.",
          ],
        },
        {
          heading: "Equipment we install",
          paragraphs: [
            "Goodman: strong value, solid warranty, great fit for most San Bernardino-area homes. Carrier: premium, quiet, top-tier efficiency. TempStar: reliable, value-engineered. Coleman: heavy-duty, good fit for the Inland Empire heat.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "How much does a new HVAC system cost?",
        a: "It depends on size, equipment, and whether ductwork or electrical needs work. We give itemized quotes — equipment, labor, materials — so you can compare apples to apples.",
      },
      {
        q: "How long does an install take?",
        a: "A straightforward AC or furnace replacement is one day. A full system or new ductwork can run two days.",
      },
      {
        q: "Do you handle permits?",
        a: "Yes, we pull permits when the job requires them and handle the inspection process.",
      },
    ],
  },
  {
    slug: "maintenance",
    title: "HVAC Maintenance & Tune-Ups",
    shortTitle: "Maintenance",
    metaTitle: "HVAC Maintenance San Bernardino | AC & Furnace Tune-Up | Mac's Aire",
    metaDescription:
      "Preventive HVAC maintenance and tune-ups in San Bernardino. Catch problems before they strand you. Call 909-862-4468.",
    primaryKeyword: "hvac maintenance san bernardino",
    secondaryKeywords: ["ac tune up", "furnace tune up", "hvac inspection"],
    iconName: "ShieldCheck",
    heroSubhead:
      "An hour in spring and an hour in fall is the cheapest insurance you can buy on a $6,000 piece of equipment.",
    oneLiner:
      "Tune-ups before each season catch the failures that would have stranded you mid-summer or mid-winter.",
    bullets: [
      "Pre-season AC tune-ups (spring)",
      "Pre-season furnace tune-ups (fall)",
      "Refrigerant charge verification",
      "Combustion safety checks on gas systems",
    ],
    body: {
      intro:
        "Manufacturers expect HVAC equipment to be serviced annually. Skipping it doesn't break the unit immediately — it shortens its lifespan, hurts efficiency every month you run it, and stacks the deck for an emergency call when you can least afford one.",
      sections: [
        {
          heading: "What's in a tune-up",
          paragraphs: [
            "AC tune-up: clean the condenser coil, check refrigerant charge, test capacitor and contactor, verify amp draw, clear the condensate line, calibrate thermostat, replace filter.",
            "Furnace tune-up: clean burners, verify gas pressure, test flame sensor, inspect heat exchanger with a camera, test safety switches, verify temperature rise, calibrate thermostat.",
          ],
        },
        {
          heading: "Why it pays back",
          paragraphs: [
            "A well-maintained AC pulls 5–15% less power. On a $300 summer electric bill, that's $15–$45 a month back. Over a 15-year system life, that's thousands of dollars — and you avoid the August-afternoon emergency call.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "How often should I get an HVAC tune-up?",
        a: "Twice a year — once in spring before AC season, once in fall before heating season. If you only do one, do the AC tune-up in spring.",
      },
      {
        q: "How long does a tune-up take?",
        a: "About 45 minutes to an hour per unit, depending on access and condition.",
      },
    ],
  },
  {
    slug: "mobile-home-hvac",
    title: "Mobile Home HVAC Service",
    shortTitle: "Mobile Home HVAC",
    metaTitle: "Mobile Home HVAC Repair San Bernardino | Mac's Aire Service",
    metaDescription:
      "Mobile home AC and heating specialists in the Inland Empire. Package units, intertherm furnaces, mobile-home-specific ducting. Call 909-862-4468.",
    primaryKeyword: "mobile home hvac san bernardino",
    secondaryKeywords: ["mobile home ac repair", "manufactured home hvac", "intertherm furnace"],
    iconName: "Home",
    heroSubhead:
      "Mobile-home HVAC isn't the same as residential. We've serviced it for two generations and know the systems other techs don't.",
    oneLiner:
      "Mobile and manufactured homes use package units, mobile-home-specific furnaces, and tight duct runs that need a tech who knows them.",
    bullets: [
      "Package units (heat pump and gas/electric)",
      "Mobile-home gas furnaces (Intertherm, Coleman, Nordyne)",
      "Mobile-home duct repair and replacement",
      "Family-owned, Inland Empire mobile parks since 1983",
    ],
    body: {
      intro:
        "Plenty of HVAC contractors will quote you on a mobile home. Few of them have actually serviced one. We've been working in Inland Empire mobile parks since 1983 — we keep parts on the truck for the systems other shops have never seen.",
      sections: [
        {
          heading: "Mobile-home package units",
          paragraphs: [
            "Most mobile homes run a single package unit on a pad outside, ducted into the home. We service all major brands and can replace the whole unit in a day if it's beyond repair.",
          ],
        },
        {
          heading: "Mobile-home gas furnaces",
          paragraphs: [
            "Intertherm, Coleman, and Nordyne mobile-home furnaces have a different cabinet, different venting, and different gas valves than a residential furnace. We carry parts.",
          ],
        },
      ],
    },
    faq: [
      {
        q: "Do you service mobile homes in the local parks?",
        a: "Yes — we've worked in most of the major mobile-home communities across San Bernardino, Highland, Colton, and Rialto for decades.",
      },
      {
        q: "Can a mobile-home furnace be replaced with a residential one?",
        a: "No — mobile-home furnaces are listed for the application and have specific venting requirements. Replacing one with a residential unit is a code violation and a safety issue.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

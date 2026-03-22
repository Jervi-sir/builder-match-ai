export const tradeCategories = [
  "Builders",
  "Plumbers",
  "Electricians",
  "Roofers",
  "Painters",
  "Heating Engineers",
  "Bathroom Fitters",
  "Kitchen Installers",
];

export const trustBadges = [
  "Verified UK tradespeople",
  "Average reply in under 45 minutes",
  "Rated jobs and reviews on every profile",
];

export const howItWorks = [
  {
    step: "01",
    title: "Describe your job",
    description:
      "Tell buildermatch.ai what you need in plain English and the wizard turns it into a structured brief.",
  },
  {
    step: "02",
    title: "Get matched fast",
    description:
      "We surface local tradespeople with the right skills, strong ratings, and realistic response times.",
  },
  {
    step: "03",
    title: "Review quotes with confidence",
    description:
      "Compare experience, reviews, and budget fit before you shortlist or book.",
  },
];

export const testimonials = [
  {
    name: "Amelia R.",
    location: "Clapham",
    quote:
      "The brief looked polished within seconds, and I had three serious bathroom fitters on the same day.",
  },
  {
    name: "Marcus T.",
    location: "Guildford",
    quote:
      "It felt like a concierge service for trades. The top match was exactly the kind of builder I wanted.",
  },
  {
    name: "Sophie L.",
    location: "Manchester",
    quote:
      "Clear quotes, proper reviews, no spam. It feels far more premium than the usual lead-gen sites.",
  },
];

export const parsedJob = {
  id: "loft-lighting-refresh",
  title: "Install LED downlights and refresh loft conversion electrics",
  category: "Electrician",
  urgency: "This week",
  budgetRange: "GBP 450 - GBP 900",
  description:
    "Customer needs 8 downlights installed, a dimmer switch added, and existing loft sockets tested before decorating starts.",
};

export const tradespeople = [
  {
    id: "harper-electrical",
    name: "Harper Electrical Co.",
    trade: "Domestic Electrician",
    rating: 4.9,
    reviews: 128,
    distance: "1.8 miles away",
    responseTime: "Replies in 18 min",
    badge: "Top Match",
    intro:
      "Specialists in loft conversions, lighting schemes, and tidy same-week installs across South London.",
    quote: "Likely quote: GBP 620 - GBP 780",
  },
  {
    id: "north-star-heating",
    name: "North Star Home Services",
    trade: "Electrical & Heating",
    rating: 4.8,
    reviews: 94,
    distance: "3.2 miles away",
    responseTime: "Replies in 31 min",
    intro:
      "Multi-trade team used to renovation work and staged visits for occupied homes.",
    quote: "Likely quote: GBP 540 - GBP 860",
  },
  {
    id: "oakwell-property",
    name: "Oakwell Property Works",
    trade: "Property Maintenance",
    rating: 4.7,
    reviews: 76,
    distance: "4.6 miles away",
    responseTime: "Replies in 42 min",
    intro:
      "Reliable fit-out contractor for snagging lists, lighting swaps, and finishing touches before handover.",
    quote: "Likely quote: GBP 500 - GBP 890",
  },
];

export const tradespersonProfile = {
  id: "harper-electrical",
  name: "Harper Electrical Co.",
  owner: "Daniel Harper",
  trade: "Domestic Electrician",
  location: "Brixton, London",
  rating: 4.9,
  reviews: 128,
  completedJobs: 240,
  responseRate: "98%",
  bio: "NICEIC-registered electricians focused on premium residential work, loft conversions, rewires, and smart lighting upgrades. We keep communication tight, protect finished spaces, and provide clear scopes before work starts.",
  categories: ["Lighting", "Rewires", "Consumer Units", "Loft Conversions", "Smart Home"],
  ratings: [
    { label: "Quality", value: 5.0 },
    { label: "Communication", value: 4.9 },
    { label: "Punctuality", value: 4.8 },
    { label: "Value", value: 4.8 },
  ],
  reviewsList: [
    {
      author: "Priya S.",
      title: "Excellent loft lighting installation",
      body: "Daniel mapped the job properly, suggested better fitting placement, and left the space spotless. Exactly the level of professionalism we hoped for.",
    },
    {
      author: "Tom W.",
      title: "Fast and reassuring",
      body: "We needed someone trustworthy before plastering. Harper turned around the quote quickly and got the first fix done on schedule.",
    },
    {
      author: "Rachel B.",
      title: "Would hire again",
      body: "Great communication, neat finish, and no surprises on price. Felt like working with a serious business, not a one-man band scrambling around.",
    },
  ],
  portfolio: [
    "Loft spotlights",
    "Kitchen pendant upgrade",
    "Hallway feature lighting",
    "Consumer unit refresh",
    "Garden office fit-out",
    "Bedroom smart dimmers",
  ],
};

export const customerDashboard = {
  stats: [
    { label: "Jobs posted", value: "12" },
    { label: "Money saved", value: "GBP 2,480" },
    { label: "Avg response time", value: "37 min" },
  ],
  jobs: [
    {
      title: "Kitchen plaster repair and repaint",
      location: "Wandsworth",
      status: "Quotes Received",
      summary: "4 local decorators responded, 2 shortlisted.",
    },
    {
      title: "Garden office electrical fit-out",
      location: "Richmond",
      status: "Booked",
      summary: "Harper Electrical booked for Tuesday, 9:00 AM.",
    },
  ],
};

export const tradespersonDashboard = {
  earnings: {
    month: "GBP 8,420",
    conversion: "31% lead-to-quote conversion",
  },
  leads: [
    {
      title: "Replace leaking shower mixer and tile trim",
      area: "Putney",
      budget: "GBP 250 - GBP 600",
    },
    {
      title: "Paint front bay windows and masonry",
      area: "Dulwich",
      budget: "GBP 700 - GBP 1,400",
    },
    {
      title: "Install EV charger on driveway",
      area: "Ealing",
      budget: "GBP 900 - GBP 1,300",
    },
  ],
  ratings: [
    { label: "Average rating", value: "4.9 / 5" },
    { label: "Review count", value: "128" },
    { label: "Response rate", value: "98%" },
  ],
};

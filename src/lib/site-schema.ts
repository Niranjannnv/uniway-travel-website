export interface DestinationServices {
  tours: boolean;
  hotels: boolean;
  transfers: boolean;
  corporate: boolean;
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  tagline: string;
  headline?: string;
  image: string;
  bestTime: string;
  idealDuration: string;
  rateNote: string;
  description: string;
  highlights: string[];
  inclusions: string[];
  tags?: string[];
  showOnHome?: boolean;
  published?: boolean;
  services: DestinationServices;
}

export interface PackageHotel {
  name: string;
  stars: string;
  city: string;
  room: string;
}

export interface PackageStage {
  day: string;
  title: string;
  route: string;
  details: string;
}

export interface PackageItem {
  id: string;
  destinationId: string;
  title: string;
  subtitle: string;
  badge: string;
  duration: string;
  rateNote: string;
  route: string;
  transport: string;
  image: string;
  published?: boolean;
  hotels: PackageHotel[];
  itinerary: PackageStage[];
  inclusions: string[];
}

export interface TestimonialItem {
  id: number | string;
  name: string;
  company: string;
  location: string;
  rating: number;
  text: string;
  published?: boolean;
}

export interface SeoEntry {
  page: string;
  title: string;
  description: string;
  url: string;
  canonical: string;
  indexable: boolean;
}

export interface SocialLinkSetting {
  id: "instagram" | "linkedin" | "facebook" | "youtube";
  label: string;
  href: string;
  enabled: boolean;
}

export interface SiteSettings {
  brandName: string;
  brandTagline: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string;
  email: string;
  officeTitle: string;
  officeEntity: string;
  officeAddress: string;
  officeHours: string;
  officeRegionNote: string;
  footerDescription: string;
  copyrightText: string;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  showLoader: boolean;
  showGlobe: boolean;
  announcementBar: {
    enabled: boolean;
    text: string;
    linkLabel: string;
    linkHref: string;
  };
  socialLinks: SocialLinkSetting[];
}

export interface StoryStat {
  target: number;
  suffix: string;
  line1: string;
  line2: string;
}

export interface CardCopy {
  code: string;
  title: string;
  desc: string;
}

export interface JourneyMilestone {
  code: string;
  year: string;
  title: string;
  desc: string;
}

export interface HomePageContent {
  hero: {
    headline: string;
    badge: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    fallbackPoster: string;
    desktopVideos: { id: string; src: string; type: string; poster: string }[];
    mobileVideos: { id: string; src: string; type: string; poster: string }[];
  };
  story: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    stats: StoryStat[];
    paragraphs: string[];
  };
  destinationsHeader: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    subtitle: string;
    ctaLabel: string;
    ctaHref: string;
  };
  expertise: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    cards: CardCopy[];
  };
  journey: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    subtitle: string;
    milestones: JourneyMilestone[];
  };
  testimonials: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    subtitle: string;
  };
  whySection: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    subtitle: string;
    cards: { title: string; desc: string }[];
  };
  contactCta: {
    badge: string;
    titlePrefix: string;
    titleScript: string;
    description: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface AboutChapter {
  year: string;
  date: string;
  city: string;
  country: string;
  coordinates: string;
  title: string;
  action: string;
  story: string;
  quote: string;
  photo: string;
  stampColor: string;
  stampText: string;
  noteLeft: string;
  noteRight: string;
}

export interface AboutPageContent {
  heroBadge: string;
  heroTitlePrefix: string;
  heroScriptWord: string;
  heroDescription: string;
  heroImage: string;
  historyBadge: string;
  historyTitlePrefix: string;
  historyScriptWord: string;
  chapters: AboutChapter[];
  statsHeadline: string;
  stats: { target: number; suffix: string; label: string }[];
  purposeBadge: string;
  purposeHeadline: string;
  missionBadge: string;
  missionTitle: string;
  missionText: string;
  missionImage: string;
  visionBadge: string;
  visionTitle: string;
  visionText: string;
  visionImage: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface ContactPageContent {
  heroBadge: string;
  heroTitlePrefix: string;
  heroScriptWord: string;
  heroDescription: string;
  heroImage: string;
  officeCoverageNote: string;
  formSubmitLabel: string;
  faqsHeadline: string;
  faqsSubtitle: string;
  faqs: FaqItem[];
}

export interface SiteCmsData {
  siteSettings: SiteSettings;
  homePage: HomePageContent;
  aboutPage: AboutPageContent;
  contactPage: ContactPageContent;
  uniwaytravel_destinations: DestinationItem[];
  uniwaytravel_packages: PackageItem[];
  uniwaytravel_testimonials: TestimonialItem[];
  uniwaytravel_logos: string[];
  uniwaytravel_seo: SeoEntry[];
}

export interface CustomerEnquiry {
  id: string;
  createdAt: string;
  source: "contact" | "dubaidmc";
  fullName: string;
  email: string;
  phoneNumber: string;
  cityOrType?: string;
  message: string;
  status: "new" | "contacted" | "quoted" | "archived";
  adminNotes: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  brandName: "Uniway Travel",
  brandTagline: "CURATING JOURNEYS, CREATING MEMORIES",
  phoneDisplay: "+91 97452 52952",
  phoneHref: "tel:+919745252952",
  whatsappNumber: "919745252952",
  email: "uniwaytravel@gmail.com",
  officeTitle: "Kerala Head Office",
  officeEntity: "Uniway Travel — Kerala, India",
  officeAddress: "Thalavady, Alappuzha, Kerala, India",
  officeHours: "Mon – Sat: 9:30 AM – 7:00 PM IST (24/7 Trip Support)",
  officeRegionNote:
    "Operating exclusively from our Kerala office, we plan custom holidays across all Indian tourist destinations as well as Thailand, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka.",
  footerDescription:
    "Crafting unforgettable B2C holidays & group packages across 10 curated destinations — with exclusive B2C & B2B partner operations in Kerala.",
  copyrightText: "© 2026 UNIWAY TRAVEL. All rights reserved.",
  maintenanceMode: false,
  maintenanceMessage:
    "We are curating fresh seasonal itineraries and resort exclusives. Reach our Kerala desk directly on +91 97452 52952.",
  showLoader: true,
  showGlobe: true,
  announcementBar: {
    enabled: false,
    text: "Custom All-India & International B2C Holiday Quotes — Live Seasonal Rates via Kerala Desk.",
    linkLabel: "Enquire Now",
    linkHref: "/contact/",
  },
  socialLinks: [
    { id: "instagram", label: "Follow Uniway Travel on Instagram", href: "https://instagram.com/uniwaytravel", enabled: true },
    { id: "linkedin", label: "Follow Uniway Travel on LinkedIn", href: "https://linkedin.com/company/uniwaytravel", enabled: true },
    { id: "facebook", label: "Follow Uniway Travel on Facebook", href: "https://facebook.com/uniwaytravel", enabled: true },
    { id: "youtube", label: "Subscribe to Uniway Travel on YouTube", href: "https://youtube.com/@uniwaytravel", enabled: true },
  ],
};

export const DEFAULT_HOME_PAGE: HomePageContent = {
  hero: {
    headline: "Discover the World, Effortlessly",
    badge: "UNIWAY TRAVEL • SIGNATURE HOLIDAYS & CURATED ESCAPES",
    primaryCtaLabel: "Explore Destinations",
    primaryCtaHref: "/destinations/",
    secondaryCtaLabel: "View Tour Packages",
    secondaryCtaHref: "/destinations/#packages",
    fallbackPoster: "/images/destinations/maldives.jpg",
    desktopVideos: [
      { id: "uniway", src: "/videos/hero-uniway.mp4", type: "video/mp4", poster: "/images/destinations/maldives.jpg" },
      { id: "bali", src: "/videos/hero-bali.webm", type: "video/webm", poster: "/images/destinations/indonesia.jpg" },
      { id: "coastal", src: "/videos/hero-coastal.webm", type: "video/webm", poster: "/images/destinations/thailand.webp" },
    ],
    mobileVideos: [
      { id: "mobile-1", src: "/videos/mobile-hero-1.mp4", type: "video/mp4", poster: "/images/destinations/maldives.jpg" },
      { id: "mobile-2", src: "/videos/mobile-hero-2.mp4", type: "video/mp4", poster: "/images/destinations/indonesia.jpg" },
      { id: "mobile-3", src: "/videos/mobile-hero-3.mp4", type: "video/mp4", poster: "/images/destinations/thailand.webp" },
    ],
  },
  story: {
    badge: "Our Story",
    titlePrefix: "Crafted With",
    titleScript: "Purpose",
    stats: [
      { target: 20, suffix: "+", line1: "Years of", line2: "Excellence" },
      { target: 200, suffix: "K+", line1: "Happy", line2: "Travellers" },
      { target: 10, suffix: "", line1: "Curated", line2: "Destinations" },
    ],
    paragraphs: [
      "Uniway Travel was founded with a simple belief — that every journey should feel effortless, deeply personal, and unforgettable.",
      "Operating exclusively from our Kerala office, we arrange bespoke holidays across every tourist destination in India alongside Thailand, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka.",
      "Whether planning a custom Bangkok–Pattaya–Phuket escape, an All-India family or group coach tour, or a honeymoon overwater retreat, our specialists bring local insider access to every itinerary.",
      "Our commitment is clear — to deliver extraordinary journeys rooted in warm hospitality, live transparent quotes, and 24/7 care at +91 97452 52952.",
    ],
  },
  destinationsHeader: {
    badge: "10 Curated Destinations & Tour Packages",
    titlePrefix: "Beyond Every",
    titleScript: "Horizon",
    subtitle:
      "Direct B2C holidays & ready-to-book tour packages across Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Bali, Malaysia, Singapore, Nepal, and Sri Lanka.",
    ctaLabel: "View All Tour Packages",
    ctaHref: "/destinations/#packages",
  },
  expertise: {
    badge: "Our Expertise",
    titlePrefix: "Travel Crafted",
    titleScript: "Your Way",
    cards: [
      {
        code: "B2C • HOLIDAYS",
        title: "Bespoke Holiday Packages",
        desc: "Tailor-made B2C family vacations, Thailand island tours, island retreats, and city breaks crafted around your dates.",
      },
      {
        code: "KERALA • B2B & B2C",
        title: "Kerala B2B & B2C Hub",
        desc: "Our exclusive dual-service desk in Kerala—supporting direct B2C holidaymakers, group buses, and B2B travel agencies.",
      },
      {
        code: "ROMANCE • ISLANDS",
        title: "Honeymoon & Luxury Villas",
        desc: "Private Maldives water villas, Bali rainforest sanctuaries, and romantic sunset cruises with VIP amenities.",
      },
      {
        code: "GROUPS • COACH & VAN",
        title: "Family & Group Departures",
        desc: "Smoothly coordinated multi-generational holidays, 45-seater Kerala coach tours, and private van Thailand tours.",
      },
      {
        code: "TRANSFERS • CARE",
        title: "Flights, Visas & Transfers",
        desc: "End-to-end itinerary support including airport meet-and-greet, private chauffeurs, and 24/7 concierge care.",
      },
      {
        code: "10 DESTINATIONS",
        title: "Dedicated Specialists",
        desc: "Local expertise across Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal & Sri Lanka.",
      },
    ],
  },
  journey: {
    badge: "Our Journey",
    titlePrefix: "Growing Across",
    titleScript: "Horizons",
    subtitle:
      "A visual timeline of Uniway Travel’s evolution from a boutique vision into a trusted travel name across 10 destinations and Kerala.",
    milestones: [
      { code: "MILESTONE 01", year: "APR 2017", title: "UNIWAY FOUNDED", desc: "Launched with a clear vision: deeply personal, seamless holiday planning." },
      { code: "MILESTONE 02", year: "2020", title: "KERALA HUB LAUNCH", desc: "Built our dedicated B2C & B2B Kerala travel desk supporting agencies and travelers." },
      { code: "MILESTONE 03", year: "2021", title: "100K+ TRAVELLERS", desc: "Celebrated 100,000+ happy holidaymakers across UAE and Southeast Asia." },
      { code: "MILESTONE 04", year: "2022", title: "PRIVATE FLEET & VILLAS", desc: "Expanded curated resort partnerships and private chauffeur-guided transfers." },
      { code: "MILESTONE 05", year: "2024", title: "ISLAND & HIMALAYAS", desc: "Introduced bespoke B2C programs for Maldives, Indonesia, Nepal, and Sri Lanka." },
      { code: "MILESTONE 06", year: "2026", title: "10 CURATED DESTINATIONS", desc: "Serving B2C travelers across 9 international markets + Kerala & South India coach escapes." },
    ],
  },
  testimonials: {
    badge: "LOVED BY TRAVELLERS",
    titlePrefix: "Stories That",
    titleScript: "Build Trust",
    subtitle: "Genuine stories from B2C holidaymakers worldwide and our valued B2B partner agencies in Kerala.",
  },
  whySection: {
    badge: "Why Uniway Travel",
    titlePrefix: "Experience Uniway",
    titleScript: "Excellence",
    subtitle: "Dedicated direct-to-traveller (B2C) craftsmanship across 10 destinations—paired with trusted B2B & B2C solutions exclusively in Kerala.",
    cards: [
      {
        title: "10 Curated Destinations",
        desc: "Handpicked stays and local hosts across Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal & Sri Lanka.",
      },
      {
        title: "B2C Worldwide · Kerala B2B",
        desc: "Direct bespoke holiday planning for B2C travelers everywhere, plus exclusive B2B agency support from our Kerala hub.",
      },
      {
        title: "24/7 Holiday Concierge",
        desc: "Real-time traveler assistance ensuring seamless airport pickups, hotel check-ins, and excursion timing throughout your trip.",
      },
      {
        title: "Tailor-Made Itineraries",
        desc: "From Bangkok–Pattaya–Phuket tours and Kanyakumari coastal escapes to Dubai penthouses and Maldives pool villas.",
      },
      {
        title: "Seamless Ground Transfers",
        desc: "Trusted private sedans, 11-seater vans, 45-seater Kerala coaches, and island transfers curated for complete comfort.",
      },
      {
        title: "Trusted Care & Value",
        desc: "Two decades of hospitality expertise delivering memorable B2C holidays and reliable Kerala B2B partnerships.",
      },
    ],
  },
  contactCta: {
    badge: "Let's plan your next escape",
    titlePrefix: "Journeys That Go",
    titleScript: "Beyond Ordinary.",
    description:
      "Call or WhatsApp our Kerala office on +91 97452 52952 for customised holidays across India and international destinations.",
    primaryLabel: "Contact Uniway",
    primaryHref: "/contact/",
    secondaryLabel: "Explore Packages",
    secondaryHref: "/destinations/",
  },
};

export const DEFAULT_ABOUT_PAGE: AboutPageContent = {
  heroBadge: "ABOUT UNIWAY TRAVEL",
  heroTitlePrefix: "Beyond Destinations, We Create",
  heroScriptWord: "Experiences",
  heroDescription:
    "Uniway Travel curates seamless B2C holidays and coach packages across Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka—backed by our dual B2C & B2B partner operations exclusively in Kerala.",
  heroImage: "/images/about_hero.jpg",
  historyBadge: "Our History • Scroll to Explore",
  historyTitlePrefix: "Stories that",
  historyScriptWord: "Inspire",
  chapters: [
    {
      year: "2017",
      date: "April 14, 2017",
      city: "Cochin · Kerala",
      country: "India Hub (B2C & B2B)",
      coordinates: "9.9312° N, 76.2673° E",
      title: "UNIWAY FOUNDED",
      action: "Kerala Travel Desk Launch",
      story:
        "Uniway Travel began with a personal conviction: to elevate holiday planning with heartfelt hospitality and transparent care. Starting in Kerala, we served both direct B2C families and regional travel partners.",
      quote: '"Every great journey begins with trust, clarity, and genuine care."',
      photo: "/images/destinations/kanyakumari.jpg",
      stampColor: "#0F766E",
      stampText: "COK / KERALA HUB",
      noteLeft: "Day 1: Crafting personal B2C holidays and supporting local Kerala agencies.",
      noteRight: "First Kerala family departure & B2B agency partnership approved!",
    },
    {
      year: "2020",
      date: "September 22, 2020",
      city: "Dubai & UAE",
      country: "United Arab Emirates (B2C)",
      coordinates: "25.2048° N, 55.2708° E",
      title: "UAE EXPANSION",
      action: "B2C Dubai Holidays",
      story:
        "We expanded our curated direct-to-traveller B2C operations into Dubai and Abu Dhabi—pairing iconic coastal resorts, desert safaris, and private transfers into effortless family and honeymoon escapes.",
      quote: '"Luxury in travel is when every border and transfer fades away."',
      photo: "/images/destinations/dubai.webp",
      stampColor: "#9D7527",
      stampText: "DXB / B2C ESCAPES",
      noteLeft: "Direct Dubai resort access for couples, families, and celebration groups.",
      noteRight: "Every itinerary reviewed by dedicated destination specialists.",
    },
    {
      year: "2021",
      date: "December 18, 2021",
      city: "Maldives & Islands",
      country: "Indian Ocean (B2C)",
      coordinates: "4.1755° N, 73.5093° E",
      title: "100K+ TRAVELLERS",
      action: "B2C Island Sanctuaries",
      story:
        "Surpassing 100,000 happy travelers, Uniway Travel introduced dedicated Maldives honeymoon and island-villa curation alongside Thailand and Indonesia.",
      quote: '"One hundred thousand stories, each tailored around real memories."',
      photo: "/images/destinations/maldives.jpg",
      stampColor: "#0F766E",
      stampText: "MLE / WATER VILLAS",
      noteLeft: "Speedboat & seaplane transfers coordinated door-to-door.",
      noteRight: "Honeymoon & family feedback scores exceed 99% satisfaction.",
    },
    {
      year: "2022",
      date: "June 05, 2022",
      city: "Southeast Asia",
      country: "Singapore & Malaysia (B2C)",
      coordinates: "1.3521° N, 103.8198° E",
      title: "ASIA CORRIDOR",
      action: "Singapore, Malaysia & Bali",
      story:
        "We strengthened direct resort relationships across Singapore, Kuala Lumpur, Langkawi, and Bali—delivering signature twin-centre B2C family and leisure itineraries.",
      quote: '"Thoughtful pacing turns multi-city travel into pure relaxation."',
      photo: "/images/destinations/singapore.jpg",
      stampColor: "#9D7527",
      stampText: "SIN · KUL / B2C",
      noteLeft: "Seamless city-to-island transitions with private local hosts.",
      noteRight: "Handpicked family attractions and priority tickets included.",
    },
    {
      year: "2024",
      date: "October 30, 2024",
      city: "Bangkok & Hanoi",
      country: "Thailand & Vietnam (B2C)",
      coordinates: "13.7563° N, 100.5018° E",
      title: "MEKONG & THAI HUBS",
      action: "Southeast Asian Escapes",
      story:
        "From Ha Long Bay overnight cruises and Hoi An lantern towns to Phuket pool villas, Pattaya Floating Market, and Sanctuary of Truth, Uniway Travel expanded dedicated B2C experiences across Vietnam and Thailand.",
      quote: '"Genuine local insight unlocks places most tourists rush past."',
      photo: "/images/destinations/thailand.webp",
      stampColor: "#0F766E",
      stampText: "BKK · HAN / 2024",
      noteLeft: "Curated boutique stays in Bangkok, Pattaya, Phuket, and Hanoi.",
      noteRight: "Blending heritage gastronomy with private four & five-star stays.",
    },
    {
      year: "2026",
      date: "January 01, 2026",
      city: "Himalayas & Indian Ocean",
      country: "Nepal, Sri Lanka & Kanyakumari",
      coordinates: "27.7172° N, 85.3240° E",
      title: "10 SIGNATURES",
      action: "All 10 Destinations · Kerala Hub",
      story:
        "Today Uniway Travel unites 10 extraordinary destinations—Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka—for direct B2C travelers and Kerala group tours, while serving both B2C and B2B partners from our Kerala hub.",
      quote: '"Ten remarkable worlds, one warm Kerala hospitality promise."',
      photo: "/images/destinations/nepal.jpg",
      stampColor: "#9D7527",
      stampText: "UNIWAY TRAVEL / 2026",
      noteLeft: "B2C holidays worldwide; B2C & B2B operations anchored in Kerala.",
      noteRight: "Call +91 97452 52952 whenever you are ready to travel.",
    },
  ],
  statsHeadline: "Direct B2C holidays across 10 destinations — with B2C & B2B excellence anchored in Kerala.",
  stats: [
    { target: 200, suffix: "K+", label: "Happy travellers" },
    { target: 75, suffix: "+", label: "Travel specialists" },
    { target: 10, suffix: "", label: "Signature destinations" },
    { target: 20, suffix: "+", label: "Years of expertise" },
  ],
  purposeBadge: "Our Purpose",
  purposeHeadline: "To design joyful journeys built on clarity, warmth, and trusted expertise.",
  missionBadge: "Our Mission",
  missionTitle: "Driven by Excellence",
  missionText:
    "To deliver seamless direct-to-traveller B2C holidays and coach packages across Thailand, Kerala & Kanyakumari, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka—while empowering travel partners exclusively in Kerala through dedicated B2B and B2C support.",
  missionImage: "/images/destinations/vietnam.webp",
  visionBadge: "Our Vision",
  visionTitle: "Beyond Tomorrow",
  visionText:
    "To stand as the most trusted name for tailor-made holidays from Kerala to the Middle East, the Indian Ocean, and Asia—where every trip feels effortless from your first WhatsApp enquiry on +91 97452 52952 to your flight home.",
  visionImage: "/images/destinations/sri-lanka.jpg",
};

export const DEFAULT_CONTACT_PAGE: ContactPageContent = {
  heroBadge: "Contact Us",
  heroTitlePrefix: "Start Your Next",
  heroScriptWord: "Journey",
  heroDescription:
    "Connect with our Kerala office at +91 97452 52952 for tailor-made holiday packages across all India tourist spots and international destinations.",
  heroImage: "/images/contact_hero.jpg",
  officeCoverageNote:
    "Operating exclusively from our Kerala office, we plan custom holidays across all Indian tourist destinations as well as Thailand, Dubai & UAE, Vietnam, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka.",
  formSubmitLabel: "Send Enquiry",
  faqsHeadline: "Your questions, answered",
  faqsSubtitle: "Everything about Uniway Travel’s Kerala office, Indian & international tours.",
  faqs: [
    {
      q: "What travel services does Uniway Travel offer?",
      a: "Uniway Travel curates bespoke holiday packages, All-India & Kerala coach tours, honeymoon villa escapes, family tours, airport transfers, flights, and hotel stays across India and 9 international destinations from our Kerala office.",
    },
    {
      q: "How can I book a holiday with Uniway Travel?",
      a: "Send us an enquiry on this page, call +91 97452 52952, or message us on WhatsApp with your destination, preferred dates, and traveller details. Our Kerala specialists craft a personalised itinerary with live seasonal rates.",
    },
    {
      q: "Where is Uniway Travel’s office located?",
      a: "Our office is located exclusively in Kerala (Thalavady, Alappuzha, Kerala, India), from where our team manages all pan-India and international holiday bookings.",
    },
    {
      q: "Which destinations does Uniway Travel specialize in?",
      a: "We arrange trips across every tourist destination in India (Kerala, Kanyakumari, Kashmir, Ladakh, Rajasthan, Goa, Andaman & more) alongside Thailand, Dubai & UAE, Vietnam, Maldives, Indonesia (Bali), Malaysia, Singapore, Nepal, and Sri Lanka.",
    },
    {
      q: "Can Uniway Travel customize honeymoon or family group holidays?",
      a: "Absolutely! Every Thailand private van tour, India coach or family trip, Maldives water villa escape, or Bali pool villa stay is tailored around your preferred dates, number of days, and budget.",
    },
    {
      q: "Why are fixed prices not listed on the website?",
      a: "Hotel tariffs, flight fares, and seasonal availability change continuously. Sharing your dates and group size lets us give you the most accurate, up-to-date live rate.",
    },
    {
      q: "Do you provide assistance while travelling?",
      a: "Yes! Every traveler receives direct emergency and concierge WhatsApp support at +91 97452 52952 throughout their journey.",
    },
  ],
};

export const HOME_DEST_DEFAULTS: Record<string, { headline: string; tags: string[] }> = {
  thailand: {
    headline: "Timeless Culture, Floating Markets & Tropical Islands.",
    tags: ["Bangkok & Pattaya", "Phuket Islands", "Flexible Days", "Private Transfers", "Custom Quote"],
  },
  kanyakumari: {
    headline: "Every Indian Destination — Tailored to Your Dates & Group.",
    tags: ["All India Custom Tours", "Kerala & Kanyakumari", "Kashmir · Rajasthan · Goa", "Private Cars & 45-Seaters", "Live Rates on Request"],
  },
  dubai: {
    headline: "Iconic Skylines, Golden Dunes & Coastal Resorts.",
    tags: ["Private Holidays", "Desert Safari", "Burj Khalifa", "Luxury Stays", "Custom Days"],
  },
  vietnam: {
    headline: "Limestone Karsts, Lantern Towns & Coastal Retreats.",
    tags: ["Ha Long Cruises", "Da Nang & Hoi An", "Phu Quoc", "Flexible Itinerary"],
  },
  maldives: {
    headline: "Private Water Villas & Turquoise Atolls.",
    tags: ["Honeymoon Villas", "Seaplane & Speedboat", "All-Inclusive Resorts", "Custom Nights"],
  },
  indonesia: {
    headline: "Bali Temples, Rainforests & Ocean Cliffs.",
    tags: ["Private Pool Villas", "Nusa Penida", "Ubud Nature", "Romantic Getaways"],
  },
  malaysia: {
    headline: "Modern Skylines, Highlands & Rainforest Islands.",
    tags: ["Family Vacations", "City & Highlands", "Island Stays", "Guided Tours"],
  },
  singapore: {
    headline: "Garden City Icons & Waterfront Luxury.",
    tags: ["Family Fun", "Sentosa Resorts", "City Cruises", "Custom Access"],
  },
  nepal: {
    headline: "Himalayan Majesty & Sacred Valleys.",
    tags: ["Mountain Views", "Cultural Heritage", "Scenic Flights", "Chitwan Safari"],
  },
  "sri-lanka": {
    headline: "Emerald Tea Estates & Coastal Heritage.",
    tags: ["Hill Country", "Wildlife Safari", "Southern Beaches", "Private Chauffeur"],
  },
};

export function normalizeCmsData(raw: Partial<SiteCmsData>): SiteCmsData {
  const destinations = (raw.uniwaytravel_destinations || []).map((d) => {
    const homeDef = HOME_DEST_DEFAULTS[d.id];
    return {
      ...d,
      headline: d.headline || homeDef?.headline || d.tagline,
      tags: Array.isArray(d.tags) && d.tags.length > 0 ? d.tags : homeDef?.tags || d.highlights?.slice(0, 4) || [],
      showOnHome: d.showOnHome !== false,
      published: d.published !== false,
    };
  });

  const packages = (raw.uniwaytravel_packages || []).map((p) => ({
    ...p,
    published: p.published !== false,
  }));

  const testimonials = (raw.uniwaytravel_testimonials || []).map((t) => ({
    ...t,
    published: t.published !== false,
  }));

  const siteSettings: SiteSettings = {
    ...DEFAULT_SITE_SETTINGS,
    ...(raw.siteSettings || {}),
    announcementBar: {
      ...DEFAULT_SITE_SETTINGS.announcementBar,
      ...(raw.siteSettings?.announcementBar || {}),
    },
    socialLinks:
      Array.isArray(raw.siteSettings?.socialLinks) && raw.siteSettings!.socialLinks.length > 0
        ? raw.siteSettings!.socialLinks
        : DEFAULT_SITE_SETTINGS.socialLinks,
  };

  const homePage: HomePageContent = {
    hero: { ...DEFAULT_HOME_PAGE.hero, ...(raw.homePage?.hero || {}) },
    story: { ...DEFAULT_HOME_PAGE.story, ...(raw.homePage?.story || {}) },
    destinationsHeader: { ...DEFAULT_HOME_PAGE.destinationsHeader, ...(raw.homePage?.destinationsHeader || {}) },
    expertise: { ...DEFAULT_HOME_PAGE.expertise, ...(raw.homePage?.expertise || {}) },
    journey: { ...DEFAULT_HOME_PAGE.journey, ...(raw.homePage?.journey || {}) },
    testimonials: { ...DEFAULT_HOME_PAGE.testimonials, ...(raw.homePage?.testimonials || {}) },
    whySection: { ...DEFAULT_HOME_PAGE.whySection, ...(raw.homePage?.whySection || {}) },
    contactCta: { ...DEFAULT_HOME_PAGE.contactCta, ...(raw.homePage?.contactCta || {}) },
  };

  const aboutPage: AboutPageContent = {
    ...DEFAULT_ABOUT_PAGE,
    ...(raw.aboutPage || {}),
    chapters:
      Array.isArray(raw.aboutPage?.chapters) && raw.aboutPage!.chapters.length > 0
        ? raw.aboutPage!.chapters
        : DEFAULT_ABOUT_PAGE.chapters,
    stats:
      Array.isArray(raw.aboutPage?.stats) && raw.aboutPage!.stats.length > 0
        ? raw.aboutPage!.stats
        : DEFAULT_ABOUT_PAGE.stats,
  };

  const contactPage: ContactPageContent = {
    ...DEFAULT_CONTACT_PAGE,
    ...(raw.contactPage || {}),
    faqs:
      Array.isArray(raw.contactPage?.faqs) && raw.contactPage!.faqs.length > 0
        ? raw.contactPage!.faqs
        : DEFAULT_CONTACT_PAGE.faqs,
  };

  return {
    siteSettings,
    homePage,
    aboutPage,
    contactPage,
    uniwaytravel_destinations: destinations,
    uniwaytravel_packages: packages,
    uniwaytravel_testimonials: testimonials,
    uniwaytravel_logos: raw.uniwaytravel_logos || [],
    uniwaytravel_seo: raw.uniwaytravel_seo || [],
  };
}

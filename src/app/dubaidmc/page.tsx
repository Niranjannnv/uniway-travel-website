"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  MessageCircle,
  Search,
} from "lucide-react";

const WHATSAPP_PREFILL =
  "https://wa.me/919745252952?text=" +
  encodeURIComponent(
    "Hello Uniway Travel Team, I would like to plan a customised B2C holiday in Dubai & the UAE."
  );

const COUNTRY_CODES = [
  { code: "+91", country: "India", flag: "🇮🇳", iso: "IN" },
  { code: "+971", country: "United Arab Emirates", flag: "🇦🇪", iso: "AE" },
  { code: "+966", country: "Saudi Arabia", flag: "🇸🇦", iso: "SA" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧", iso: "GB" },
  { code: "+1", country: "United States / Canada", flag: "🇺🇸", iso: "US" },
  { code: "+968", country: "Oman", flag: "🇴🇲", iso: "OM" },
  { code: "+974", country: "Qatar", flag: "🇶🇦", iso: "QA" },
  { code: "+965", country: "Kuwait", flag: "🇰🇼", iso: "KW" },
  { code: "+973", country: "Bahrain", flag: "🇧🇭", iso: "BH" },
  { code: "+65", country: "Singapore", flag: "🇸🇬", iso: "SG" },
  { code: "+60", country: "Malaysia", flag: "🇲🇾", iso: "MY" },
  { code: "+66", country: "Thailand", flag: "🇹🇭", iso: "TH" },
  { code: "+62", country: "Indonesia", flag: "🇮🇩", iso: "ID" },
  { code: "+94", country: "Sri Lanka", flag: "🇱🇰", iso: "LK" },
  { code: "+977", country: "Nepal", flag: "🇳🇵", iso: "NP" },
  { code: "+84", country: "Vietnam", flag: "🇻🇳", iso: "VN" },
  { code: "+960", country: "Maldives", flag: "🇲🇻", iso: "MV" },
  { code: "+49", country: "Germany", flag: "🇩🇪", iso: "DE" },
  { code: "+33", country: "France", flag: "🇫🇷", iso: "FR" },
  { code: "+61", country: "Australia", flag: "🇦🇺", iso: "AU" },
];

const UAE_SERVICES = [
  {
    waypoint: "01 / STAY",
    title: "Handpicked Resorts & Hotels",
    description:
      "Boutique beachfront resorts, Downtown penthouses, and family-friendly stays across Dubai and Abu Dhabi.",
  },
  {
    waypoint: "02 / TRANSFER",
    title: "Chauffeur Airport Transfers",
    description:
      "Private meet-and-greet airport pickups, luxury sedans, and spacious family vans from DXB, AUH & SHJ.",
  },
  {
    waypoint: "03 / EXPLORE",
    title: "Guided City & Emirate Tours",
    description:
      "Private Dubai skyline tours, Old Dubai abra cruises, and Louvre & Grand Mosque day trips in Abu Dhabi.",
  },
  {
    waypoint: "04 / EXPERIENCE",
    title: "Attractions & Desert Safaris",
    description:
      "Priority Burj Khalifa At The Top access, private dune dinners, yacht charters, and theme park passes.",
  },
  {
    waypoint: "05 / PERSONALISE",
    title: "Tailor-Made B2C Itineraries",
    description:
      "Custom pace-based itineraries designed around couples, honeymoons, families with kids, and elders.",
  },
  {
    waypoint: "06 / KERALA B2B",
    title: "Family Groups & Kerala Trade",
    description:
      "Complete celebration & group holiday coordination—with dedicated B2B support exclusively via Kerala.",
  },
];

const WHY_CARDS = [
  {
    num: "01",
    title: "01 — Direct B2C Value",
    heading: "Direct B2C Value",
    description: "Honest package pricing for Dubai & UAE hotels, flights, passes, and transfers.",
    image: "/images/why/why_b2b_rates.webp",
    alt: "Uniway Travel hospitality partners welcoming guests in Dubai",
  },
  {
    num: "02",
    title: "02 — Fast Custom Proposals",
    heading: "Fast Custom Proposals",
    description: "Receive clear day-by-day UAE itineraries with transparent inclusions.",
    image: "/images/why/why_fast_quotations.webp",
    alt: "Holiday specialist preparing custom UAE itinerary",
  },
  {
    num: "03",
    title: "03 — 24/7 Traveller Concierge",
    heading: "24/7 Traveller Concierge",
    description: "Dedicated WhatsApp and on-ground assistance throughout your stay in the Emirates.",
    image: "/images/why/why_operational_support.webp",
    alt: "24/7 Uniway Travel concierge team assisting guests",
  },
  {
    num: "04",
    title: "04 — Transparent Policies",
    heading: "Transparent Policies",
    description: "Upfront visa guidance, clear inclusions, and flexible amendment options.",
    image: "/images/why/why_transparent_policies.webp",
    alt: "Clear travel booking confirmation and documentation",
  },
  {
    num: "05",
    title: "05 — Private Chauffeur Care",
    heading: "Private Chauffeur Care",
    description: "Confirmed reservations, licensed local guides, and punctual private vehicles.",
    image: "/images/why/why_reliable_delivery.webp",
    alt: "Chauffeur greeting guests beside executive vehicle in Dubai",
  },
  {
    num: "06",
    title: "06 — Flexible Holiday Pacing",
    heading: "Flexible Holiday Pacing",
    description: "Designed for your family’s rhythm—plus Kerala B2B agency support when needed.",
    image: "/images/why/why_flexible_planning.webp",
    alt: "Tailoring bespoke UAE holiday plans",
  },
];

const CLIENT_SEGMENTS = [
  "Couples & Honeymoons",
  "Family Vacations",
  "Luxury Escapes",
  "Private Group Trips",
  "Kerala B2B Partners",
];

const PROCESS_STEPS = [
  {
    step: "01",
    waypoint: "01 / SHARE",
    title: "Share Your Dates & Wishes",
    description: "Travel dates, guest count, preferred hotel style, and must-see sights.",
  },
  {
    step: "02",
    waypoint: "02 / CUSTOMISE",
    title: "Review Your UAE Plan",
    description: "Refine stays, desert safaris, yacht timings, and budget with zero pressure.",
  },
  {
    step: "03",
    waypoint: "03 / CONFIRM",
    title: "Lock In Your Vouchers",
    description: "Receive confirmed hotel, attraction, transfer, and UAE tourist visa documents.",
  },
  {
    step: "04",
    waypoint: "04 / ENJOY",
    title: "Travel With 24/7 Care",
    description: "Relax with dedicated local airport pickups and round-the-clock WhatsApp support.",
  },
];

const UAE_FAQS = [
  {
    question: "Who can book Dubai & UAE holidays through Uniway Travel?",
    answer:
      "We serve direct B2C holidaymakers (families, couples, solo & group travelers) globally—while also offering dedicated B2B agency support exclusively in Kerala.",
  },
  {
    question: "What details should I share for a UAE holiday quote?",
    answer:
      "Your preferred travel dates, number of adults and children (with ages), hotel star rating preference, departure city, and must-visit experiences.",
  },
  {
    question: "Do your Dubai packages include UAE tourist visas and airport transfers?",
    answer:
      "Yes! We arrange 30-day and 60-day UAE tourist visas along with private meet-and-greet airport transfers on request.",
  },
  {
    question: "Do you arrange experiences outside Dubai such as Abu Dhabi?",
    answer:
      "Yes—including Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, Ferrari World, Yas Island stays, and Ras Al Khaimah resorts.",
  },
  {
    question: "Can Uniway Travel design twin-centre UAE + Maldives holidays?",
    answer:
      "Yes! Combining 4 nights in Dubai with 4 nights in a Maldives water villa is one of our most requested B2C honeymoon and family itineraries.",
  },
  {
    question: "How quickly will I receive my custom quote?",
    answer:
      "Our specialists typically reply with a tailored holiday proposal within 1–2 business hours.",
  },
  {
    question: "How do Kerala travel agencies access B2B rates?",
    answer:
      "Travel partners registered in Kerala can contact our Kerala office via our Contact page or WhatsApp (+91 97452 52952).",
  },
  {
    question: "Do you support travellers while they are already in Dubai?",
    answer:
      "Yes, 24/7 live WhatsApp and phone concierge support is provided to all Uniway Travel guests throughout their stay.",
  },
];

const STARS = Array.from({ length: 34 }, (_, idx) => {
  const seed = (idx * 37 + 13) % 97;
  const seed2 = (idx * 53 + 29) % 89;
  const size = idx % 5 === 0 ? 2.5 : idx % 2 === 0 ? 1.8 : 1.2;
  return {
    id: idx,
    top: `${(seed * 1.03) % 100}%`,
    left: `${(seed2 * 1.11) % 100}%`,
    size: `${size}px`,
    duration: `${6 + (idx % 7) * 1.4}s`,
    delay: `${(idx % 5) * 0.8}s`,
    dx: `${((idx % 3) - 1) * 18}px`,
    dy: `${((idx % 4) - 1.5) * 14}px`,
  };
});

function ServiceBlueprintSvg({ index, isHovered }: { index: number; isHovered: boolean }) {
  const stroke = isHovered ? "#D4AF37" : "rgba(247, 245, 242, 0.3)";
  const common = {
    viewBox: "0 0 120 120",
    fill: "none",
    stroke,
    strokeWidth: "1.2",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    style: { width: "100%", height: "100%", transition: "stroke 0.3s ease" },
  };

  switch (index) {
    case 0:
      return (
        <svg {...common}>
          <rect x="38" y="24" width="44" height="68" rx="2" />
          <line x1="38" y1="36" x2="82" y2="36" />
          <line x1="38" y1="50" x2="82" y2="50" />
          <line x1="38" y1="64" x2="82" y2="64" />
          <line x1="38" y1="78" x2="82" y2="78" />
          <circle cx="96" cy="24" r="8" />
        </svg>
      );
    case 1:
      return (
        <svg {...common}>
          <path d="M 18 78 L 26 78 L 36 66 L 76 66 L 88 78 L 102 78 Q 106 78 106 82 L 106 88 Q 106 90 102 90 L 96 90 M 74 90 H 44 M 22 90 L 16 90 Q 12 90 12 86 L 12 82 Q 12 78 18 78 Z" />
          <circle cx="33" cy="90" r="7" />
          <circle cx="85" cy="90" r="7" />
          <line x1="8" y1="102" x2="112" y2="102" />
        </svg>
      );
    case 2:
      return (
        <svg {...common}>
          <path d="M 24 88 Q 48 48 72 88" />
          <rect x="84" y="36" width="24" height="52" rx="1" />
          <path d="M 14 98 Q 45 88 70 98 T 108 96" strokeDasharray="3,3" />
        </svg>
      );
    case 3:
      return (
        <svg {...common}>
          <line x1="32" y1="16" x2="32" y2="94" />
          <rect x="52" y="32" width="36" height="24" rx="3" />
          <path d="M 10 98 Q 40 90 70 98 T 115 95" />
        </svg>
      );
    case 4:
      return (
        <svg {...common}>
          <circle cx="60" cy="50" r="28" />
          <circle cx="60" cy="50" r="23" strokeDasharray="2,3" />
          <circle cx="60" cy="50" r="3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M 16 52 Q 60 30 104 52" />
          <line x1="14" y1="84" x2="106" y2="84" />
          <rect x="70" y="20" width="30" height="18" rx="2" />
        </svg>
      );
  }
}

export default function DubaiDmcPage() {
  const [form, setForm] = useState({
    name: "",
    cityOrType: "",
    countryCode: "+91",
    whatsappNumber: "",
    workEmail: "",
    travelRequirements: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [bannerError, setBannerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [hoveredWhy, setHoveredWhy] = useState<number | null>(null);
  const [hoveredClient, setHoveredClient] = useState<number | null>(null);
  const [hoveredProcess, setHoveredProcess] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Dubai & UAE Holidays | Uniway Travel B2C & Kerala Hub";
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCountryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  const selectedCountry = useMemo(
    () => COUNTRY_CODES.find((c) => c.code === form.countryCode) || COUNTRY_CODES[0],
    [form.countryCode]
  );

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_CODES;
    return COUNTRY_CODES.filter(
      (c) =>
        c.country.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.iso.toLowerCase().includes(q)
    );
  }, [countrySearch]);

  const scrollToForm = (e?: React.MouseEvent) => {
    e?.preventDefault();
    const el = document.getElementById("uae-enquiry-card");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Your name is required.";
    if (!form.cityOrType.trim()) errs.cityOrType = "City or booking preference is required.";
    if (!form.whatsappNumber.trim()) errs.whatsappNumber = "WhatsApp or phone number is required.";
    if (form.workEmail.trim() && !/\S+@\S+\.\S+/.test(form.workEmail)) {
      errs.workEmail = "Please enter a valid email address.";
    }
    if (!form.travelRequirements.trim()) {
      errs.travelRequirements = "Please share your travel dates and requirements.";
    }

    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) {
      setBannerError("Please fill in the highlighted fields below so our UAE concierge team can tailor your holiday.");
      return;
    }

    setBannerError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "dubaidmc",
          fullName: form.name.trim(),
          email: form.workEmail.trim() || "WhatsApp / Phone Enquiry",
          phoneNumber: `${form.countryCode} ${form.whatsappNumber.trim()}`,
          cityOrType: form.cityOrType.trim(),
          message: form.travelRequirements.trim(),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setBannerError(json.error || "Unable to submit request right now. Please WhatsApp us directly.");
        return;
      }
      setSubmittedName(form.name.trim());
    } catch {
      setBannerError("Network error while sending request. Please message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmittedName(null);
    setForm({
      name: "",
      cityOrType: "",
      countryCode: "+91",
      whatsappNumber: "",
      workEmail: "",
      travelRequirements: "",
    });
    setFieldErrors({});
    setBannerError("");
  };

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", overflowX: "hidden" }}>
      <style>{`
        .dmc-hero-section {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background-color: #070B12;
          color: #F7F5EF;
          overflow: hidden;
          padding: clamp(130px, 15vw, 175px) 24px clamp(80px, 10vw, 120px) 24px;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dmc-hero-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to bottom, #070B12 0%, transparent 18%, transparent 82%, #070B12 100%),
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 100% 100%, 60px 60px, 60px 60px;
          background-repeat: no-repeat, repeat, repeat;
          pointer-events: none;
          z-index: 0;
        }
        .dmc-ambient-emerald-orb {
          position: absolute;
          top: 15%;
          left: -8%;
          width: 580px;
          height: 580px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(20, 184, 166, 0.18) 0%, rgba(20, 184, 166, 0.03) 50%, transparent 75%);
          filter: blur(90px);
          pointer-events: none;
          z-index: 0;
        }
        .dmc-ambient-gold-orb {
          position: absolute;
          bottom: 5%;
          right: -5%;
          width: 500px;
          height: 500px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(230, 194, 109, 0.12) 0%, rgba(20, 184, 166, 0.05) 50%, transparent 75%);
          filter: blur(100px);
          pointer-events: none;
          z-index: 0;
        }
        .dmc-hero-artwork-container {
          position: absolute;
          left: 0;
          top: 0;
          width: 58%;
          height: 100%;
          min-height: 620px;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
          mask-image: linear-gradient(to right, black 25%, rgba(0, 0, 0, 0.7) 50%, transparent 95%);
          -webkit-mask-image: linear-gradient(to right, black 25%, rgba(0, 0, 0, 0.7) 50%, transparent 95%);
        }
        .dmc-artwork-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: 65% 25%;
          opacity: 0.65;
          filter: contrast(95%) brightness(88%);
          mask-image: linear-gradient(to bottom, black 75%, transparent 100%);
          -webkit-mask-image: linear-gradient(to bottom, black 75%, transparent 100%);
        }
        .dmc-artwork-tint {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(to right, rgba(7, 11, 18, 0.18) 0%, rgba(7, 11, 18, 0.5) 55%, rgba(7, 11, 18, 0.92) 85%, #070B12 100%),
            linear-gradient(to bottom, rgba(7, 11, 18, 0.12) 0%, rgba(7, 11, 18, 0.35) 65%, #070B12 100%);
          pointer-events: none;
        }
        .dmc-hero-container {
          position: relative;
          z-index: 2;
          max-width: 1260px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: clamp(36px, 5vw, 64px);
          align-items: start;
        }
        .dmc-eyebrow-badge, .dmc-section-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border: 1px solid rgba(212, 175, 55, 0.32);
          border-radius: 100px;
          background: rgba(13, 92, 62, 0.16);
          backdrop-filter: blur(6px);
          margin-bottom: 18px;
        }
        .dmc-gold-dot {
          width: 6px;
          height: 6px;
          background-color: #D4AF37;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px #D4AF37;
        }
        .dmc-main-headline {
          font-family: var(--font-heading);
          font-size: clamp(2.35rem, 4.4vw, 3.85rem);
          font-weight: 500;
          line-height: 1.14;
          letter-spacing: 0.015em;
          color: #F5F2EC;
          margin: 0 0 20px 0;
          text-shadow: 0 4px 28px rgba(0, 0, 0, 0.85);
        }
        .dmc-script-accent {
          font-family: var(--font-alex-brush), var(--font-allura), 'Alex Brush', 'Allura', cursive;
          font-size: 1.3em;
          font-weight: 400;
          line-height: 1.05;
          display: inline-block;
          background: linear-gradient(to bottom, #F5F2EC 15%, #E6C875 60%, #B8892A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          padding-right: 8px;
          vertical-align: middle;
        }
        .dmc-secondary-whatsapp-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 26px;
          border-radius: 100px;
          background: rgba(13, 92, 62, 0.22);
          border: 1px solid rgba(212, 175, 55, 0.38);
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 600;
          color: #FFFFFF;
          text-decoration: none;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dmc-secondary-whatsapp-cta:hover {
          background: rgba(13, 92, 62, 0.45);
          border-color: #D4AF37;
          transform: translateY(-2px);
        }
        .dmc-form-card {
          position: relative;
          background: linear-gradient(135deg, rgba(10, 26, 19, 0.72) 0%, rgba(5, 13, 9, 0.92) 100%);
          backdrop-filter: blur(30px);
          border: 1px solid rgba(212, 175, 55, 0.22);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 24px 80px rgba(0, 0, 0, 0.65);
          border-radius: 24px;
          padding: clamp(24px, 4vw, 40px);
        }
        .dmc-input-field, .dmc-textarea-field {
          background-color: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 12px;
          color: #F5F2EC;
          font-family: var(--font-sans);
          font-size: 0.94rem;
          padding: 13px 16px;
          width: 100%;
          box-sizing: border-box;
          transition: all 0.25s ease;
          outline: none;
        }
        .dmc-input-field:focus, .dmc-textarea-field:focus, .dmc-phone-input:focus {
          border-color: #D4AF37;
          background-color: rgba(13, 92, 62, 0.1);
          box-shadow: 0 0 16px rgba(212, 175, 55, 0.18);
        }
        .dmc-input-field.has-error, .dmc-textarea-field.has-error, .dmc-phone-input.has-error {
          border-color: rgba(212, 175, 55, 0.85);
        }
        .dmc-textarea-field { min-height: 105px; resize: vertical; line-height: 1.55; }
        .dmc-country-trigger {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 0 12px;
          background: rgba(13, 92, 62, 0.2);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-right: none;
          border-radius: 12px 0 0 12px;
          color: #F5F2EC;
          cursor: pointer;
          white-space: nowrap;
        }
        .dmc-phone-input {
          flex: 1;
          min-width: 0;
          background-color: rgba(255, 255, 255, 0.025);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 0 12px 12px 0;
          color: #F5F2EC;
          font-size: 0.94rem;
          padding: 13px 16px;
          outline: none;
        }
        .dmc-country-dropdown-menu {
          position: absolute;
          top: calc(100% + 6px);
          left: 0;
          width: 310px;
          max-width: 90vw;
          background: #07140E;
          border: 1px solid rgba(212, 175, 55, 0.25);
          border-radius: 14px;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.8);
          z-index: 100;
          overflow: hidden;
        }
        .dmc-country-option {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 12px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #F5F2EC;
          font-size: 0.84rem;
          cursor: pointer;
          text-align: left;
        }
        .dmc-country-option:hover { background: rgba(13, 92, 62, 0.25); }
        .dmc-country-option.is-selected { background: rgba(13, 92, 62, 0.45); color: #E6C875; }
        .dmc-primary-submit-btn, .dmc-services-primary-cta, .dmc-why-primary-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 15px 32px;
          border-radius: 14px;
          border: 1px solid rgba(255, 244, 214, 0.75);
          background: linear-gradient(135deg, #F3D98B 0%, #D4A94B 100%);
          color: #070B12;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          cursor: pointer;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.55), 0 10px 30px rgba(212, 169, 75, 0.32);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
        }
        .dmc-primary-submit-btn { width: 100%; }
        .dmc-primary-submit-btn:hover, .dmc-services-primary-cta:hover, .dmc-why-primary-cta:hover {
          box-shadow: 0 14px 36px rgba(230, 194, 109, 0.44);
          transform: translateY(-2px);
        }
        .dmc-dark-grid-section {
          background-color: #070B12;
          width: 100%;
          padding: 110px 24px 115px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 5;
          overflow: hidden;
          box-sizing: border-box;
        }
        .dmc-dark-grid-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to bottom, #070B12 0%, transparent 22%, transparent 80%, #070B12 100%),
            radial-gradient(circle at 50% 25%, rgba(20, 184, 166, 0.12) 0%, transparent 65%),
            linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 60px 60px, 60px 60px;
          background-repeat: no-repeat, no-repeat, repeat, repeat;
          pointer-events: none;
          z-index: 0;
        }
        .dmc-script-subheading {
          font-family: var(--font-alex-brush), var(--font-allura), 'Alex Brush', 'Allura', cursive;
          font-size: 1.38em;
          font-weight: 400;
          line-height: 1.25;
          display: inline-block;
          margin-top: 2px;
          padding: 0.05em 0.35em 0.25em 0.15em;
          background: linear-gradient(to bottom, #F5F2EC 15%, #E6C875 60%, #B8892A 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .dmc-services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; width: 100%; position: relative; z-index: 2; }
        .dmc-service-card, .dmc-process-card {
          position: relative;
          overflow: hidden;
          background-color: rgba(10, 26, 19, 0.6);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 16px;
          padding: 24px 22px;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          min-height: 180px;
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .dmc-service-card:hover, .dmc-process-card:hover {
          transform: translate3d(0, -8px, 0);
          border-color: rgba(212, 175, 55, 0.55);
          box-shadow: 0 20px 60px rgba(13, 92, 62, 0.2), 0 12px 40px rgba(0, 0, 0, 0.45);
        }
        .dmc-why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; width: 100%; position: relative; z-index: 2; }
        .dmc-why-card {
          position: relative;
          background: linear-gradient(180deg, rgba(10, 26, 19, 0.85) 0%, rgba(5, 13, 9, 0.96) 100%);
          border: 1px solid rgba(212, 175, 55, 0.16);
          border-radius: 22px;
          padding: 10px 10px 20px 10px;
          display: flex;
          flex-direction: column;
          transition: all 400ms cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
        }
        .dmc-why-card:hover { border-color: rgba(212, 175, 55, 0.55); transform: translate3d(0, -8px, 0); }
        .dmc-why-photo { width: 100%; height: 100%; object-fit: cover; filter: contrast(104%) saturate(1.06); transition: transform 700ms ease, filter 500ms ease; }
        .dmc-why-card:hover .dmc-why-photo { transform: scale(1.05); filter: contrast(108%) saturate(1.12); }
        .dmc-clients-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 20px; width: 100%; position: relative; z-index: 2; }
        .dmc-client-card {
          position: relative;
          background: linear-gradient(180deg, rgba(10, 26, 19, 0.78) 0%, rgba(5, 13, 9, 0.92) 100%);
          border: 1px solid rgba(212, 175, 55, 0.18);
          border-radius: 18px;
          padding: 34px 22px 30px 22px;
          min-height: 148px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: all 350ms ease;
        }
        .dmc-client-card:hover { border-color: rgba(212, 175, 55, 0.55); transform: translate3d(0, -6px, 0); }
        .dmc-client-card-underline { width: 30px; height: 2px; background: #D4AF37; border-radius: 2px; margin-top: 18px; transition: width 0.35s ease; }
        .dmc-client-card:hover .dmc-client-card-underline { width: 48px; background: #E6C875; }
        .dmc-process-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 22px; width: 100%; position: relative; z-index: 2; }
        .dmc-faq-item { border-bottom: 1px solid rgba(212, 175, 55, 0.14); }
        .dmc-faq-item:first-child { border-top: 1px solid rgba(212, 175, 55, 0.14); }
        .dmc-faq-icon-wrapper {
          display: flex; align-items: center; justify-content: center; width: 34px; height: 34px;
          border-radius: 50%; border: 1px solid rgba(212, 175, 55, 0.25); background: rgba(13, 92, 62, 0.14);
          color: rgba(245, 242, 236, 0.65); flex-shrink: 0; transition: all 0.35s ease;
        }
        .dmc-faq-icon-wrapper.is-open { border-color: #D4AF37; background: rgba(13, 92, 62, 0.38); color: #E6C875; transform: rotate(180deg); }
        @keyframes dmcStarDrift {
          0% { opacity: 0.15; transform: translate(0, 0) scale(1); }
          50% { opacity: 0.75; transform: translate(var(--dx), var(--dy)) scale(1.3); }
          100% { opacity: 0.15; transform: translate(0, 0) scale(1); }
        }
        .dmc-animate-star { position: absolute; background-color: #E6C875; border-radius: 50%; box-shadow: 0 0 4px #D4AF37; animation: dmcStarDrift var(--dur) ease-in-out var(--delay) infinite; }
        @media (max-width: 1023px) {
          .dmc-hero-container { display: flex; flex-direction: column; gap: 48px; }
          .dmc-services-grid, .dmc-why-grid, .dmc-process-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
          .dmc-clients-grid { grid-template-columns: repeat(3, 1fr); gap: 16px; }
        }
        @media (max-width: 991px) {
          .dmc-hero-artwork-container { width: 100%; height: 480px; mask-image: linear-gradient(to bottom, transparent 0%, black 15%, black 75%, transparent 100%); }
        }
        @media (max-width: 767px) {
          .dmc-dark-grid-section { padding: 65px 16px; }
          .dmc-services-grid, .dmc-why-grid, .dmc-process-grid, .dmc-clients-grid { grid-template-columns: 1fr; gap: 16px; }
        }
        @media (max-width: 640px) { .hidden-mobile { display: none !important; } .dmc-hero-section { padding-top: 110px; } }
      `}</style>

      {/* 1. HERO + ENQUIRY FORM */}
      <section className="dmc-hero-section" id="dubai-uae-hero">
        <div className="dmc-hero-grid-bg" aria-hidden="true" />
        <div className="dmc-ambient-emerald-orb" aria-hidden="true" />
        <div className="dmc-ambient-gold-orb" aria-hidden="true" />

        <div className="dmc-hero-artwork-container" aria-hidden="true">
          <img src="/images/dubai_hero.webp" alt="Dubai Skyline and Burj Khalifa at Sunset" className="dmc-artwork-img" />
          <div className="dmc-artwork-tint" />
        </div>

        <div className="dmc-hero-container">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
            <div className="dmc-eyebrow-badge">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "rgba(245, 242, 236, 0.9)" }}>
                UNIWAY TRAVEL • UAE B2C HOLIDAYS &amp; KERALA B2B HUB
              </span>
            </div>

            <h1 className="dmc-main-headline">
              Curated Dubai &amp; UAE <br className="hidden-mobile" />
              Holidays{" "}
              <span className="dmc-script-accent">Made Effortless</span>
            </h1>

            <div style={{ fontSize: "clamp(1.05rem, 1.45vw, 1.25rem)", fontWeight: 600, lineHeight: 1.45, color: "#E6C875", marginBottom: "16px" }}>
              Handpicked resorts. Private transfers. 24/7 WhatsApp concierge.
            </div>

            <p style={{ fontSize: "clamp(0.95rem, 1.15vw, 1.05rem)", lineHeight: 1.72, color: "rgba(245, 242, 236, 0.82)", margin: "0 0 32px 0", maxWidth: "580px" }}>
              Designed directly for B2C families, honeymooners, and leisure travelers heading to Dubai and Abu Dhabi—with dedicated B2B agency rates supported exclusively through our Kerala office.
            </p>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "12px", width: "100%" }}>
              <a href={WHATSAPP_PREFILL} target="_blank" rel="noopener noreferrer" className="dmc-secondary-whatsapp-cta">
                <MessageCircle size={16} style={{ color: "#25D366", flexShrink: 0 }} />
                <span>WhatsApp Our UAE Desk</span>
                <span aria-hidden="true">↗</span>
              </a>
              <div style={{ fontSize: "0.76rem", color: "rgba(245, 242, 236, 0.48)", letterSpacing: "0.03em" }}>
                Kerala Office &amp; UAE Concierge • +91 97452 52952
              </div>
            </div>
          </div>

          <div style={{ width: "100%" }}>
            <div id="uae-enquiry" style={{ position: "relative", top: "-110px", visibility: "hidden" }} />
            <div className="dmc-form-card" id="uae-enquiry-card">
              <div style={{ marginBottom: "24px" }}>
                <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "0.68rem", fontWeight: 700, letterSpacing: "2px", color: "#D4AF37", textTransform: "uppercase", marginBottom: "6px" }}>
                  <span style={{ width: "5px", height: "5px", backgroundColor: "#D4AF37", borderRadius: "50%" }} aria-hidden="true" />
                  <span>UAE HOLIDAY ENQUIRY</span>
                </div>
                <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 2.3vw, 2.1rem)", fontWeight: 500, color: "#F5F2EC", margin: "0 0 6px 0" }}>
                  Get Your Custom UAE Quote
                </h2>
                <p style={{ fontSize: "0.9rem", lineHeight: 1.5, color: "rgba(245, 242, 236, 0.68)", margin: 0 }}>
                  Share your travel dates and wishlist with Uniway Travel.
                </p>
              </div>

              {bannerError && (
                <div
                  role="alert"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    background: "rgba(212, 175, 55, 0.12)",
                    border: "1px solid rgba(212, 175, 55, 0.4)",
                    color: "#E6C875",
                    fontSize: "0.84rem",
                    marginBottom: "18px",
                  }}
                >
                  <AlertCircle size={17} style={{ color: "#D4AF37", flexShrink: 0, marginTop: "2px" }} />
                  <span>{bannerError}</span>
                </div>
              )}

              {submittedName ? (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", padding: "20px 8px 12px" }}>
                  <div style={{ width: "72px", height: "72px", borderRadius: "50%", background: "rgba(13, 92, 62, 0.25)", border: "1px solid rgba(212, 175, 55, 0.45)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "20px" }}>
                    <CheckCircle2 size={44} style={{ color: "#D4AF37" }} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 500, color: "#F5F2EC", margin: "0 0 10px" }}>
                    Holiday Request Received!
                  </h3>
                  <p style={{ fontSize: "0.94rem", lineHeight: 1.6, color: "rgba(245, 242, 236, 0.75)", margin: "0 0 24px", maxWidth: "440px" }}>
                    Thank you, <strong style={{ color: "#F5F2EC" }}>{submittedName}</strong>. Your Uniway Travel UAE holiday specialist will follow up within <strong>1–2 business hours</strong>.
                  </p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
                    <a
                      href={WHATSAPP_PREFILL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        width: "100%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        padding: "14px 22px",
                        borderRadius: "100px",
                        background: "#25D366",
                        color: "#040A07",
                        fontWeight: 600,
                        fontSize: "0.9rem",
                        textDecoration: "none",
                      }}
                    >
                      <MessageCircle size={17} /> Follow Up on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      style={{
                        background: "transparent",
                        border: "1px solid rgba(212, 175, 55, 0.35)",
                        color: "#E6C875",
                        borderRadius: "100px",
                        padding: "12px 20px",
                        fontSize: "0.85rem",
                        cursor: "pointer",
                      }}
                    >
                      Plan Another Trip
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }} noValidate>
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="dmc-name" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "rgba(230, 200, 117, 0.72)" }}>
                      Your Name *
                    </label>
                    <input
                      id="dmc-name"
                      type="text"
                      placeholder="e.g. Arjun Nair"
                      className={`dmc-input-field ${fieldErrors.name ? "has-error" : ""}`}
                      value={form.name}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, name: e.target.value }));
                        setFieldErrors((p) => ({ ...p, name: "" }));
                      }}
                    />
                    {fieldErrors.name && <span style={{ color: "#E6C875", fontSize: "0.75rem" }}>{fieldErrors.name}</span>}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="dmc-city" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "rgba(230, 200, 117, 0.72)" }}>
                      Departure City / Booking Type *
                    </label>
                    <input
                      id="dmc-city"
                      type="text"
                      placeholder="e.g. Kochi (B2C Family Holiday) or Kerala B2B Partner"
                      className={`dmc-input-field ${fieldErrors.cityOrType ? "has-error" : ""}`}
                      value={form.cityOrType}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, cityOrType: e.target.value }));
                        setFieldErrors((p) => ({ ...p, cityOrType: "" }));
                      }}
                    />
                    {fieldErrors.cityOrType && <span style={{ color: "#E6C875", fontSize: "0.75rem" }}>{fieldErrors.cityOrType}</span>}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="dmc-whatsapp" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "rgba(230, 200, 117, 0.72)" }}>
                      WhatsApp / Phone Number *
                    </label>
                    <div ref={dropdownRef} style={{ position: "relative", display: "flex", alignItems: "stretch", width: "100%" }}>
                      <button
                        type="button"
                        aria-label="Select country dialing code"
                        onClick={() => setCountryDropdownOpen((o) => !o)}
                        className="dmc-country-trigger"
                      >
                        <span style={{ fontSize: "1.1rem" }}>{selectedCountry.flag}</span>
                        <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>{selectedCountry.code}</span>
                        <ChevronDown size={14} />
                      </button>
                      <input
                        id="dmc-whatsapp"
                        type="tel"
                        placeholder="97452 52952"
                        className={`dmc-phone-input ${fieldErrors.whatsappNumber ? "has-error" : ""}`}
                        value={form.whatsappNumber}
                        onChange={(e) => {
                          setForm((f) => ({ ...f, whatsappNumber: e.target.value }));
                          setFieldErrors((p) => ({ ...p, whatsappNumber: "" }));
                        }}
                      />

                      {countryDropdownOpen && (
                        <div className="dmc-country-dropdown-menu">
                          <div style={{ padding: "8px 10px", borderBottom: "1px solid rgba(212,175,55,0.16)", display: "flex", alignItems: "center", gap: "8px" }}>
                            <Search size={14} style={{ color: "rgba(245,242,236,0.45)" }} />
                            <input
                              type="text"
                              placeholder="Search country..."
                              value={countrySearch}
                              onChange={(e) => setCountrySearch(e.target.value)}
                              style={{ width: "100%", background: "transparent", border: "none", color: "#F5F2EC", fontSize: "0.84rem", outline: "none" }}
                            />
                          </div>
                          <div style={{ maxHeight: "220px", overflowY: "auto", padding: "4px" }}>
                            {filteredCountries.map((c) => (
                              <button
                                key={`${c.iso}-${c.code}`}
                                type="button"
                                onClick={() => {
                                  setForm((f) => ({ ...f, countryCode: c.code }));
                                  setCountryDropdownOpen(false);
                                  setCountrySearch("");
                                }}
                                className={`dmc-country-option ${c.code === form.countryCode ? "is-selected" : ""}`}
                              >
                                <span>{c.flag}</span>
                                <span style={{ flex: 1 }}>{c.country}</span>
                                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem" }}>{c.code}</span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {fieldErrors.whatsappNumber && <span style={{ color: "#E6C875", fontSize: "0.75rem" }}>{fieldErrors.whatsappNumber}</span>}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    <label htmlFor="dmc-requirements" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase", color: "rgba(230, 200, 117, 0.72)" }}>
                      Holiday Preferences *
                    </label>
                    <textarea
                      id="dmc-requirements"
                      placeholder="Dates, adults/kids, hotel tier, Burj Khalifa, Desert Safari, Abu Dhabi tour..."
                      className={`dmc-textarea-field ${fieldErrors.travelRequirements ? "has-error" : ""}`}
                      value={form.travelRequirements}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, travelRequirements: e.target.value }));
                        setFieldErrors((p) => ({ ...p, travelRequirements: "" }));
                      }}
                    />
                    {fieldErrors.travelRequirements && <span style={{ color: "#E6C875", fontSize: "0.75rem" }}>{fieldErrors.travelRequirements}</span>}
                  </div>

                  <button type="submit" disabled={submitting} className="dmc-primary-submit-btn">
                    {submitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Preparing Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Request My UAE Quote</span>
                        <span aria-hidden="true">→</span>
                      </>
                    )}
                  </button>

                  <p style={{ fontSize: "0.78rem", color: "rgba(245, 242, 236, 0.5)", textAlign: "center", margin: 0 }}>
                    Protected under Uniway Travel&apos;s{" "}
                    <Link href="/privacy/" style={{ color: "#E6C875", textDecoration: "underline" }}>
                      Privacy Policy.
                    </Link>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES */}
      <section className="dmc-dark-grid-section" id="services">
        <div style={{ maxWidth: "1040px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", maxWidth: "780px", marginBottom: "44px" }}>
            <div className="dmc-section-pill">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                UAE EXPERIENCES
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem, 3.6vw, 2.85rem)", fontWeight: 500, color: "#F5F2EC", margin: 0 }}>
              <span>Complete Dubai &amp; UAE</span>
              <span className="dmc-script-subheading" style={{ display: "block" }}>Holiday Care</span>
            </h2>
          </div>

          <div className="dmc-services-grid">
            {UAE_SERVICES.map((item, idx) => {
              const hovered = hoveredService === idx;
              return (
                <div
                  key={item.waypoint}
                  className="dmc-service-card"
                  onMouseEnter={() => setHoveredService(idx)}
                  onMouseLeave={() => setHoveredService(null)}
                >
                  <div style={{ position: "absolute", right: "-6px", bottom: "-8px", width: "104px", height: "104px", opacity: hovered ? 0.22 : 0.1, pointerEvents: "none" }}>
                    <ServiceBlueprintSvg index={idx} isHovered={hovered} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: "14px", zIndex: 3 }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#E6C875", letterSpacing: "2px", fontWeight: 500 }}>
                      {item.waypoint}
                    </span>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: hovered ? "#D4AF37" : "rgba(255, 255, 255, 0.2)" }} />
                  </div>
                  <h3 style={{ fontFamily: "var(--font-sans)", fontSize: "1.08rem", fontWeight: 500, color: "#F5F2EC", margin: "0 0 8px 0", zIndex: 3 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.84rem", lineHeight: 1.55, color: "rgba(245, 242, 236, 0.72)", margin: 0, zIndex: 3 }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: "48px" }}>
            <a href="#uae-enquiry-card" onClick={scrollToForm} className="dmc-services-primary-cta">
              <span>Request Rates for Your Trip</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 3. WHY UNIWAY */}
      <section className="dmc-dark-grid-section" id="why-uniway">
        <div style={{ maxWidth: "1080px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", maxWidth: "820px", marginBottom: "48px" }}>
            <div className="dmc-section-pill">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                WHY UNIWAY TRAVEL
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 3.8vw, 3rem)", fontWeight: 500, color: "#F5F2EC", margin: 0 }}>
              <span>Built Around Effortless</span>
              <span className="dmc-script-subheading" style={{ display: "block" }}>Holiday Experiences</span>
            </h2>
          </div>

          <div className="dmc-why-grid">
            {WHY_CARDS.map((card, idx) => (
              <div
                key={card.num}
                className="dmc-why-card"
                onMouseEnter={() => setHoveredWhy(idx)}
                onMouseLeave={() => setHoveredWhy(null)}
              >
                <div style={{ position: "relative", width: "100%", height: "165px", borderRadius: "15px", overflow: "hidden", backgroundColor: "#06140e" }}>
                  <img src={card.image} alt={card.alt} className="dmc-why-photo" />
                  <span style={{ position: "absolute", top: "10px", left: "10px", fontFamily: "var(--font-mono)", fontSize: "0.68rem", fontWeight: 600, color: "#E6C875", background: "rgba(4, 10, 7, 0.85)", border: "1px solid rgba(212,175,55,0.3)", borderRadius: "6px", padding: "3px 8px" }}>
                    {card.num}
                  </span>
                </div>
                <div style={{ padding: "16px 10px 4px" }}>
                  <h3 style={{ fontSize: "1.05rem", fontWeight: 500, color: hoveredWhy === idx ? "#E6C875" : "#F5F2EC", margin: "0 0 8px" }}>
                    <span style={{ fontFamily: "var(--font-mono)", color: "#D4AF37", fontWeight: 600 }}>{card.num} —</span> {card.heading}
                  </h3>
                  <p style={{ fontSize: "0.85rem", lineHeight: 1.55, color: "rgba(247, 245, 242, 0.68)", margin: 0 }}>
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "52px" }}>
            <a href="#uae-enquiry-card" onClick={scrollToForm} className="dmc-why-primary-cta">
              <span>Talk to Our UAE Specialists</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. WHO WE CURATE FOR */}
      <section className="dmc-dark-grid-section" id="your-clients-section">
        <div style={{ position: "absolute", top: 0, right: 0, width: "60%", height: "100%", pointerEvents: "none", zIndex: 1, overflow: "hidden" }} aria-hidden="true">
          <img
            src="/images/dubai_clients_skyline.webp"
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "right center", opacity: 0.62 }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #070B12 0%, rgba(7, 11, 18, 0.92) 18%, rgba(7, 11, 18, 0.68) 42%, transparent 100%)" }} />
        </div>

        <div style={{ maxWidth: "1240px", width: "100%", position: "relative", zIndex: 2 }}>
          <div style={{ marginBottom: "52px", maxWidth: "820px" }}>
            <div className="dmc-section-pill">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                EVERY STYLE OF HOLIDAY
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 3.8vw, 3.1rem)", fontWeight: 500, color: "#F5F2EC", margin: 0 }}>
              <span>A UAE Itinerary for</span>
              <span className="dmc-script-subheading" style={{ display: "block", paddingLeft: "0.05em" }}>Every Traveller</span>
            </h2>
          </div>

          <div className="dmc-clients-grid">
            {CLIENT_SEGMENTS.map((label, idx) => (
              <div
                key={label}
                className="dmc-client-card"
                onMouseEnter={() => setHoveredClient(idx)}
                onMouseLeave={() => setHoveredClient(null)}
              >
                <span style={{ fontSize: "1.05rem", fontWeight: 500, color: hoveredClient === idx ? "#E6C875" : "#F5F2EC", lineHeight: 1.38 }}>
                  {label}
                </span>
                <span className="dmc-client-card-underline" aria-hidden="true" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. HOW IT WORKS */}
      <section className="dmc-dark-grid-section" id="how-it-works-section">
        <div style={{ maxWidth: "1140px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", maxWidth: "800px", marginBottom: "50px" }}>
            <div className="dmc-section-pill">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                HOW IT WORKS
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 3.8vw, 2.95rem)", fontWeight: 500, color: "#F5F2EC", margin: 0 }}>
              <span>From Enquiry to</span>
              <span className="dmc-script-subheading" style={{ display: "block" }}>Smooth Boarding</span>
            </h2>
          </div>

          <div className="dmc-process-grid">
            {PROCESS_STEPS.map((item, idx) => (
              <div
                key={item.step}
                className="dmc-process-card"
                onMouseEnter={() => setHoveredProcess(idx)}
                onMouseLeave={() => setHoveredProcess(null)}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginBottom: "14px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.65rem", color: "#E6C875", letterSpacing: "2px" }}>
                    {item.waypoint}
                  </span>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: hoveredProcess === idx ? "#D4AF37" : "rgba(255,255,255,0.2)" }} />
                </div>
                <h3 style={{ fontSize: "1.05rem", fontWeight: 500, color: "#F5F2EC", margin: "0 0 8px" }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: "0.84rem", lineHeight: 1.55, color: "rgba(245, 242, 236, 0.72)", margin: 0 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQS */}
      <section className="dmc-dark-grid-section" id="faq">
        <div style={{ maxWidth: "960px", width: "100%", display: "flex", flexDirection: "column", alignItems: "center", position: "relative", zIndex: 2 }}>
          <div style={{ textAlign: "center", maxWidth: "780px", marginBottom: "56px" }}>
            <div className="dmc-section-pill">
              <span className="dmc-gold-dot" aria-hidden="true" />
              <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                FAQS
              </span>
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 3.8vw, 2.95rem)", fontWeight: 500, color: "#F5F2EC", margin: 0 }}>
              <span>Questions Before You</span>
              <span className="dmc-script-subheading" style={{ display: "block" }}>Plan Your Trip?</span>
            </h2>
          </div>

          <div style={{ width: "100%" }}>
            {UAE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="dmc-faq-item">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "20px",
                      padding: "26px 8px",
                      background: "transparent",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                      color: "#F5F2EC",
                    }}
                  >
                    <span style={{ fontSize: "clamp(1.05rem, 1.45vw, 1.18rem)", fontWeight: 500, color: isOpen ? "#E6C875" : "rgba(245, 242, 236, 0.92)", flex: 1 }}>
                      {item.question}
                    </span>
                    <span className={`dmc-faq-icon-wrapper ${isOpen ? "is-open" : ""}`} aria-hidden="true">
                      <ChevronDown size={18} />
                    </span>
                  </button>
                  <div className={`smooth-accordion ${isOpen ? "is-open" : ""}`}>
                    <div className="smooth-accordion-inner">
                      <div style={{ padding: "0 44px 28px 8px" }}>
                        <p style={{ fontSize: "clamp(0.95rem, 1.25vw, 1.04rem)", lineHeight: 1.75, color: "rgba(245, 242, 236, 0.78)", margin: 0 }}>
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section
        className="dmc-dark-grid-section"
        style={{ minHeight: "76vh", justifyContent: "center", textAlign: "center", padding: "clamp(90px, 12vh, 140px) 24px" }}
      >
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }} aria-hidden="true">
          {STARS.map((st) => (
            <span
              key={st.id}
              className="dmc-animate-star"
              style={{ top: st.top, left: st.left, width: st.size, height: st.size, "--dur": st.duration, "--delay": st.delay, "--dx": st.dx, "--dy": st.dy } as React.CSSProperties}
            />
          ))}
        </div>

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "12%",
            left: "50%",
            transform: "translateX(-50%)",
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(4rem, 13vw, 12rem)",
            fontWeight: 900,
            letterSpacing: "0.06em",
            color: "transparent",
            WebkitTextStroke: "1px rgba(212, 175, 55, 0.08)",
            pointerEvents: "none",
            zIndex: 1,
            whiteSpace: "nowrap",
          }}
        >
          UNIWAY TRAVEL
        </div>

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            width: "100%",
            height: "380px",
            background: "linear-gradient(to top, rgba(13, 92, 62, 0.28) 0%, rgba(212, 175, 55, 0.14) 45%, transparent 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        <div style={{ position: "relative", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center", maxWidth: "860px", width: "100%" }}>
          <div className="dmc-section-pill" style={{ marginBottom: "24px" }}>
            <span className="dmc-gold-dot" aria-hidden="true" />
            <span style={{ fontSize: "0.72rem", fontWeight: 500, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              LET’S PLAN YOUR NEXT UAE ESCAPE
            </span>
          </div>

          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.3rem, 5.2vw, 4.3rem)", fontWeight: 500, color: "#FFFFFF", margin: "0 0 20px" }}>
            <span style={{ display: "block" }}>Let’s Get Started</span>
            <span className="dmc-script-subheading">Your Dubai Holiday Starts Here.</span>
          </h2>

          <p style={{ fontSize: "clamp(0.98rem, 1.6vw, 1.12rem)", lineHeight: 1.7, color: "rgba(245, 242, 236, 0.72)", maxWidth: "680px", margin: "0 auto 40px" }}>
            Share your dates with Uniway Travel for B2C Dubai &amp; UAE packages—or reach our Kerala desk for Kerala B2B agency rates.
          </p>

          <div style={{ display: "flex", gap: "16px", justifyContent: "center", alignItems: "center", flexWrap: "wrap", width: "100%" }}>
            <a href="#uae-enquiry-card" onClick={scrollToForm} className="dmc-primary-submit-btn" style={{ width: "auto" }}>
              Request a Custom Quote
            </a>
            <a href={WHATSAPP_PREFILL} target="_blank" rel="noopener noreferrer" className="dmc-secondary-whatsapp-cta">
              <MessageCircle size={18} style={{ color: "#25D366" }} />
              <span>WhatsApp Our Team</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import {
  ArrowRight,
  ArrowUp,
  Briefcase,
  Compass,
  House,
  Mail,
  MapPin,
  MessageSquare,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { CallIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { PreloaderContext, type PreloaderPhase } from "@/components/PreloaderContext";
import {
  GlowBarLoader,
  WelcomeOverlay,
  runPageEntranceAnimations,
} from "@/components/IntroLoaderAndWelcome";

const COMPANY_MENU = [
  { name: "About Us", href: "/about/" },
  { name: "Our Expertise", href: "/#services" },
  { name: "Our Journey", href: "/#journey" },
  { name: "Testimonials", href: "/#testimonials" },
];

export const UNIWAY_DESTINATIONS_NAV = [
  { id: "thailand", label: "Thailand" },
  { id: "kanyakumari", label: "All India & Kerala" },
  { id: "dubai", label: "Dubai & UAE" },
  { id: "vietnam", label: "Vietnam" },
  { id: "maldives", label: "Maldives" },
  { id: "indonesia", label: "Indonesia" },
  { id: "malaysia", label: "Malaysia" },
  { id: "singapore", label: "Singapore" },
  { id: "nepal", label: "Nepal" },
  { id: "sri-lanka", label: "Sri Lanka" },
];

const SOCIAL_LINKS = [
  {
    label: "Follow Uniway Travel on Instagram",
    href: "https://instagram.com/uniwaytravel",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    label: "Follow Uniway Travel on LinkedIn",
    href: "https://linkedin.com/company/uniwaytravel",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Follow Uniway Travel on Facebook",
    href: "https://facebook.com/uniwaytravel",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
  {
    label: "Subscribe to Uniway Travel on YouTube",
    href: "https://youtube.com/@uniwaytravel",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
];

function BrandLogoBadge({ size = "md", className = "" }: { size?: "sm" | "md" | "lg"; className?: string }) {
  const dims =
    size === "lg"
      ? { h: "64px", pad: "14px 28px" }
      : size === "sm"
      ? { h: "32px", pad: "5px 12px" }
      : { h: "38px", pad: "6px 15px" };

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: dims.pad,
        borderRadius: "100px",
        background:
          "linear-gradient(135deg, rgba(255, 255, 255, 0.94) 0%, rgba(244, 240, 232, 0.88) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        boxShadow:
          "inset 0 1px 0 rgba(255, 255, 255, 0.8), 0 8px 28px rgba(0, 0, 0, 0.28)",
      }}
    >
      <img
        src="/images/uniway-logo.png"
        alt="Uniway Travel"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        style={{ height: dims.h, width: "auto", objectFit: "contain", display: "block" }}
      />
    </span>
  );
}

function waitForImageReady(img: HTMLImageElement): Promise<void> {
  if (img.complete) return Promise.resolve();
  return new Promise((resolve) => {
    const settle = () => {
      img.removeEventListener("load", settle);
      img.removeEventListener("error", settle);
      resolve();
    };
    img.addEventListener("load", settle, { once: true });
    img.addEventListener("error", settle, { once: true });
  });
}

function Header() {
  const pathname = usePathname();
  const { siteSettings, uniwaytravel_destinations } = useSiteContent();
  const navDestinations = uniwaytravel_destinations
    .filter((d) => d.published !== false)
    .map((d) => ({ id: d.id, label: d.name }));
  const isDubaiDmc = pathname === "/dubaidmc" || pathname === "/dubaidmc/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdown, setDropdown] = useState<"company" | "destinations" | null>(null);
  const [mobileCompanyOpen, setMobileCompanyOpen] = useState(false);
  const [mobileDestOpen, setMobileDestOpen] = useState(false);
  const [dmcSection, setDmcSection] = useState("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (isDubaiDmc) {
        const y = window.scrollY + 240;
        let current = "";
        for (const id of ["services", "why-uniway", "faq"]) {
          const el =
            document.getElementById(id) ||
            (id === "services" ? document.getElementById("uae-services-section") : null) ||
            (id === "why-uniway" ? document.getElementById("why-uniway-section") : null) ||
            (id === "faq" ? document.getElementById("faq-section") : null);
          if (el && y >= el.offsetTop && y < el.offsetTop + el.offsetHeight) {
            current = id;
          }
        }
        setDmcSection(current);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [isDubaiDmc]);

  const scrollToDmcSection = (e: React.MouseEvent, id: string) => {
    if (!isDubaiDmc) return;
    e.preventDefault();
    setMobileOpen(false);
    const el =
      document.getElementById(id) ||
      (id === "uae-enquiry" ? document.getElementById("uae-enquiry-card") : null);
    if (el) {
      const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 95);
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const handleHashLink = (e: React.MouseEvent, href: string) => {
    setMobileOpen(false);
    setDropdown(null);
    const hash = href.includes("#") ? href.split("#")[1] : null;
    if (hash && pathname === "/") {
      const el = document.getElementById(hash);
      if (el) {
        e.preventDefault();
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const handleDestinationLink = (e: React.MouseEvent, id: string) => {
    setMobileOpen(false);
    setDropdown(null);
    if (pathname.startsWith("/destinations")) {
      e.preventDefault();
      window.location.hash = `#destination-${id}`;
      window.dispatchEvent(new Event("hashchange"));
    }
  };

  const handleAllDestinationsLink = (e: React.MouseEvent) => {
    setMobileOpen(false);
    setDropdown(null);
    if (pathname.startsWith("/destinations") && window.location.hash) {
      e.preventDefault();
      window.history.pushState(null, "", "/destinations/");
      window.dispatchEvent(new Event("hashchange"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const isCompanyRoute = pathname.startsWith("/about");
  const isDestRoute = pathname.startsWith("/destinations");
  const isPackagesRoute = pathname.startsWith("/packages");
  const isContactRoute = pathname.startsWith("/contact");
  const isHomeRoute = pathname === "/";

  return (
    <>
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(7, 11, 18, 0.58)",
            backdropFilter: "blur(8px)",
            zIndex: 999,
          }}
        />
      )}

      <header
        className="header-container"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          padding: scrolled ? "14px 5%" : "22px 5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          zIndex: 1000,
          pointerEvents: "auto",
          background: mobileOpen ? "rgba(7, 11, 18, 0.65)" : "transparent",
          transition: "padding 0.3s ease, background 0.3s ease",
        }}
      >
        <Link
          href={isDubaiDmc ? "/dubaidmc/" : "/#top"}
          onClick={(e) => {
            if (pathname === "/" || isDubaiDmc) {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          aria-label={isDubaiDmc ? "Uniway Travel Dubai & UAE" : "Uniway Travel Home"}
          style={{ display: "inline-flex", alignItems: "center", textDecoration: "none", zIndex: 2 }}
        >
          <BrandLogoBadge size="md" className="header-logo-badge" />
        </Link>

        {/* Center Desktop Glass Nav */}
        <div
          className="desktop-nav-container"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            justifyContent: "center",
          }}
        >
          {isDubaiDmc ? (
            <nav
              aria-label="UAE Holidays Navigation"
              className="glass-nav-pill"
              style={{ padding: "5px 6px 5px 8px", gap: "6px" }}
            >
              {[
                { id: "services", label: "Experiences" },
                { id: "why-uniway", label: "Why Uniway" },
                { id: "faq", label: "FAQs" },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`/dubaidmc/#${item.id}`}
                  onClick={(e) => scrollToDmcSection(e, item.id)}
                  className={`glass-nav-item ${dmcSection === item.id ? "is-active" : ""}`}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.74rem",
                    fontWeight: 600,
                    letterSpacing: "1.8px",
                    textTransform: "uppercase",
                    color: dmcSection === item.id ? "#F3D98B" : "#FFFFFF",
                    textDecoration: "none",
                    opacity: dmcSection === item.id ? 1 : 0.88,
                  }}
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={(e) => scrollToDmcSection(e, "uae-enquiry")}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "1.2px",
                  textTransform: "uppercase",
                  color: "#070B12",
                  background: "linear-gradient(135deg, #F3D98B 0%, #D4A94B 100%)",
                  border: "1px solid rgba(255, 255, 255, 0.55)",
                  borderRadius: "100px",
                  padding: "8px 18px",
                  boxShadow: "0 4px 16px rgba(230, 194, 109, 0.35)",
                }}
              >
                Plan UAE Trip
              </button>
            </nav>
          ) : (
            <nav aria-label="Main Navigation" className="glass-nav-pill">
              <Link
                href="/"
                className={`glass-nav-item ${isHomeRoute ? "is-active" : ""}`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.73rem",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  opacity: isHomeRoute ? 1 : 0.88,
                }}
              >
                Home
              </Link>

              <div
                onMouseEnter={() => setDropdown("company")}
                onMouseLeave={() => setDropdown(null)}
                style={{ position: "relative", paddingTop: "6px", paddingBottom: "6px" }}
              >
                <Link
                  href="/about/"
                  onClick={() => setDropdown(null)}
                  className={`glass-nav-item ${isCompanyRoute || dropdown === "company" ? "is-active" : ""}`}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.73rem",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    opacity: dropdown === "company" || isCompanyRoute ? 1 : 0.88,
                  }}
                >
                  About
                  <span
                    style={{
                      fontSize: "0.55rem",
                      transition: "transform 0.3s ease",
                      transform: dropdown === "company" ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </span>
                </Link>
                {dropdown === "company" && (
                  <div
                    className="glass-dropdown-menu"
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      width: "210px",
                      overflow: "hidden",
                      padding: "12px 0",
                      display: "flex",
                      flexDirection: "column",
                      zIndex: 1000,
                    }}
                  >
                    {COMPANY_MENU.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleHashLink(e, item.href)}
                        className="hover:!text-[#5EEAD4] hover:bg-white/10 hover:!border-l-[#5EEAD4] hover:!pl-7"
                        style={{
                          padding: "10px 22px",
                          fontFamily: "var(--font-sans)",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          letterSpacing: "1.5px",
                          textTransform: "uppercase",
                          color: "rgba(247,245,239,0.88)",
                          textDecoration: "none",
                          transition: "all 0.2s ease",
                          borderLeft: "2px solid transparent",
                        }}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div
                onMouseEnter={() => setDropdown("destinations")}
                onMouseLeave={() => setDropdown(null)}
                style={{ position: "relative", paddingTop: "6px", paddingBottom: "6px" }}
              >
                <Link
                  href="/destinations/"
                  onClick={handleAllDestinationsLink}
                  className={`glass-nav-item ${isDestRoute || dropdown === "destinations" ? "is-active" : ""}`}
                  style={{
                    fontFamily: "var(--font-sans)",
                    fontSize: "0.73rem",
                    fontWeight: 600,
                    letterSpacing: "1.5px",
                    textTransform: "uppercase",
                    color: "#FFFFFF",
                    textDecoration: "none",
                    opacity: dropdown === "destinations" || isDestRoute ? 1 : 0.88,
                  }}
                >
                  Destinations
                  <span
                    style={{
                      fontSize: "0.55rem",
                      transition: "transform 0.3s ease",
                      transform: dropdown === "destinations" ? "rotate(180deg)" : "rotate(0deg)",
                    }}
                  >
                    ▼
                  </span>
                </Link>
                {dropdown === "destinations" && (
                  <div
                    className="glass-dropdown-menu"
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: "-40px",
                      width: "270px",
                      overflow: "hidden",
                      padding: "12px 0",
                      display: "grid",
                      gridTemplateColumns: "1fr",
                      zIndex: 1000,
                    }}
                  >
                    <Link
                      href="/destinations/"
                      onClick={handleAllDestinationsLink}
                      className="hover:!text-[#5EEAD4] hover:bg-white/10 hover:!pl-7"
                      style={{
                        padding: "9px 22px 10px",
                        marginBottom: "4px",
                        borderBottom: "1px solid rgba(255,255,255,0.1)",
                        fontFamily: "var(--font-sans)",
                        fontSize: "0.72rem",
                        fontWeight: 600,
                        letterSpacing: "1.4px",
                        textTransform: "uppercase",
                        color: "#5EEAD4",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                        borderLeft: "2px solid transparent",
                      }}
                    >
                      All Destinations →
                    </Link>
                    {navDestinations.map((dest) => (
                      <Link
                        key={dest.id}
                        href={`/destinations/#destination-${dest.id}`}
                        onClick={(e) => handleDestinationLink(e, dest.id)}
                        className="hover:!text-[#5EEAD4] hover:bg-white/10 hover:!border-l-[#5EEAD4] hover:!pl-7"
                        style={{
                          padding: "8px 22px",
                          fontFamily: "var(--font-sans)",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          letterSpacing: "1.4px",
                          textTransform: "uppercase",
                          color: "rgba(247,245,239,0.88)",
                          textDecoration: "none",
                          transition: "all 0.2s ease",
                          borderLeft: "2px solid transparent",
                        }}
                      >
                        {dest.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/packages/"
                className={`glass-nav-item ${isPackagesRoute ? "is-active" : ""}`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.73rem",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  opacity: isPackagesRoute ? 1 : 0.88,
                }}
              >
                Holiday Packages
              </Link>

              <Link
                href="/contact/"
                className={`glass-nav-item ${isContactRoute ? "is-active" : ""}`}
                style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "0.73rem",
                  fontWeight: 600,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  color: "#FFFFFF",
                  textDecoration: "none",
                  opacity: isContactRoute ? 1 : 0.88,
                }}
              >
                Contact
              </Link>
            </nav>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className={`mobile-menu-toggle ${mobileOpen ? "open" : ""}`}
          aria-label="Toggle Navigation Menu"
        >
          <span />
          <span />
        </button>
      </header>

      {/* Mobile Drawer Backdrop + Frosted Glass Panel (Outside <header> so backdrop-filter never clips position:fixed) */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
            style={{
              position: "fixed",
              inset: 0,
              backgroundColor: "rgba(4, 7, 13, 0.72)",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              zIndex: 1005,
            }}
          />
          <div
            style={{
              position: "fixed",
              top: "10px",
              right: "10px",
              bottom: "10px",
              width: "min(86%, 350px)",
              background:
                "radial-gradient(circle at 90% 8%, rgba(45, 212, 191, 0.14) 0%, transparent 45%), linear-gradient(160deg, rgba(16, 28, 46, 0.94) 0%, rgba(7, 11, 18, 0.98) 100%)",
              backdropFilter: "blur(30px) saturate(185%)",
              WebkitBackdropFilter: "blur(30px) saturate(185%)",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              borderRadius: "26px",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.18), -12px 0 48px rgba(0, 0, 0, 0.78)",
              zIndex: 1006,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "18px 16px 20px",
              overflowY: "auto",
            }}
          >
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "14px", borderBottom: "1px solid rgba(255, 255, 255, 0.1)" }}>
                  <Link href="/" onClick={() => setMobileOpen(false)} style={{ display: "inline-flex" }}>
                    <BrandLogoBadge size="sm" className="header-logo-badge" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    style={{
                      background: "linear-gradient(135deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.05))",
                      border: "1px solid rgba(255, 255, 255, 0.24)",
                      borderRadius: "50%",
                      width: "38px",
                      height: "38px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#FFFFFF",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.25)",
                    }}
                  >
                    <X size={17} />
                  </button>
                </div>

                {isDubaiDmc ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "2px", textTransform: "uppercase", color: "#5EEAD4", paddingLeft: "4px" }}>
                      UAE Holidays Navigation
                    </div>
                    <a href="/dubaidmc/#services" onClick={(e) => scrollToDmcSection(e, "services")} className="mobile-drawer-item">
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Briefcase size={17} style={{ color: "#5EEAD4" }} /> Experiences
                      </span>
                    </a>
                    <a href="/dubaidmc/#why-uniway" onClick={(e) => scrollToDmcSection(e, "why-uniway")} className="mobile-drawer-item">
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Shield size={17} style={{ color: "#5EEAD4" }} /> Why Uniway
                      </span>
                    </a>
                    <a href="/dubaidmc/#faq" onClick={(e) => scrollToDmcSection(e, "faq")} className="mobile-drawer-item">
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <MessageSquare size={17} style={{ color: "#5EEAD4" }} /> FAQs
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={(e) => scrollToDmcSection(e, "uae-enquiry")}
                      className="uniway-btn"
                      style={{ marginTop: "8px", justifyContent: "space-between", width: "100%" }}
                    >
                      <span>Plan UAE Holiday</span>
                      <span className="uniway-btn-orb"><ArrowRight size={15} /></span>
                    </button>
                  </div>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <Link
                      href="/"
                      onClick={() => setMobileOpen(false)}
                      className={`mobile-drawer-item ${isHomeRoute ? "is-active" : ""}`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <House size={17} style={{ color: isHomeRoute ? "#5EEAD4" : "rgba(247,245,239,0.72)" }} />
                        <span>Home</span>
                      </span>
                      {isHomeRoute && <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#5EEAD4" }} />}
                    </Link>

                    <Link
                      href="/about/"
                      onClick={() => setMobileOpen(false)}
                      className={`mobile-drawer-item ${isCompanyRoute ? "is-active" : ""}`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Users size={17} style={{ color: isCompanyRoute ? "#5EEAD4" : "rgba(247,245,239,0.72)" }} />
                        <span>About</span>
                      </span>
                      {isCompanyRoute && <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#5EEAD4" }} />}
                    </Link>

                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileDestOpen((v) => !v);
                          setMobileCompanyOpen(false);
                        }}
                        className={`mobile-drawer-item ${isDestRoute ? "is-active" : ""}`}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <Compass size={17} style={{ color: isDestRoute ? "#5EEAD4" : "rgba(247,245,239,0.72)" }} />
                          <span>Destinations</span>
                        </span>
                        <span style={{ fontSize: "0.7rem", color: "#5EEAD4" }}>{mobileDestOpen ? "▲" : "▼"}</span>
                      </button>
                      {mobileDestOpen && (
                        <div className="mobile-drawer-submenu">
                          <Link
                            href="/destinations/"
                            onClick={handleAllDestinationsLink}
                            style={{
                              display: "block",
                              color: "#5EEAD4",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                              textDecoration: "none",
                              borderBottom: "1px solid rgba(255,255,255,0.08)",
                              paddingBottom: "8px",
                              marginBottom: "8px",
                            }}
                          >
                            All Destinations →
                          </Link>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 10px" }}>
                            {navDestinations.map((dest) => (
                              <Link
                                key={dest.id}
                                href={`/destinations/#destination-${dest.id}`}
                                onClick={(e) => handleDestinationLink(e, dest.id)}
                                style={{
                                  color: "rgba(247,245,239,0.8)",
                                  fontSize: "0.8rem",
                                  padding: "4px 2px",
                                  textDecoration: "none",
                                }}
                              >
                                {dest.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <Link
                      href="/packages/"
                      onClick={() => setMobileOpen(false)}
                      className={`mobile-drawer-item ${isPackagesRoute ? "is-active" : ""}`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Briefcase size={17} style={{ color: isPackagesRoute ? "#5EEAD4" : "rgba(247,245,239,0.72)" }} />
                        <span>Holiday Packages</span>
                      </span>
                      {isPackagesRoute && <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#5EEAD4" }} />}
                    </Link>

                    <Link
                      href="/contact/"
                      onClick={() => setMobileOpen(false)}
                      className={`mobile-drawer-item ${isContactRoute ? "is-active" : ""}`}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <Mail size={17} style={{ color: isContactRoute ? "#5EEAD4" : "rgba(247,245,239,0.72)" }} />
                        <span>Contact</span>
                      </span>
                      {isContactRoute && <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#5EEAD4" }} />}
                    </Link>
                  </div>
                )}
              </div>

              {!isDubaiDmc && (
                <div
                  style={{
                    marginTop: "20px",
                    padding: "14px",
                    borderRadius: "18px",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    alignItems: "center",
                  }}
                >
                  <Link
                    href="/contact/"
                    onClick={() => setMobileOpen(false)}
                    className="uniway-btn"
                    style={{ width: "100%", justifyContent: "space-between" }}
                  >
                    <span>Plan Your Journey</span>
                    <span className="uniway-btn-orb"><ArrowRight size={15} /></span>
                  </Link>
                  <a href={siteSettings.phoneHref} style={{ color: "#5EEAD4", fontSize: "0.78rem", fontWeight: 600, textDecoration: "none", letterSpacing: "0.06em" }}>
                    {siteSettings.phoneDisplay} • {siteSettings.officeTitle.toUpperCase()}
                  </a>
                </div>
              )}
            </div>
        </>
      )}
    </>
  );
}

function Footer({ onOpenCookies }: { onOpenCookies: () => void }) {
  const pathname = usePathname();
  const { siteSettings, uniwaytravel_destinations } = useSiteContent();
  const navDestinations = uniwaytravel_destinations
    .filter((d) => d.published !== false)
    .map((d) => ({ id: d.id, label: d.name }));
  const enabledSocials = SOCIAL_LINKS.map((base) => {
    const match = siteSettings.socialLinks.find((s) => base.label.toLowerCase().includes(s.id));
    return {
      ...base,
      href: match?.href || base.href,
      enabled: match ? match.enabled : true,
    };
  }).filter((s) => s.enabled);
  const waHref = `https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`;
  const isDubaiDmc = pathname === "/dubaidmc" || pathname === "/dubaidmc/";
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleHashNav = (e: React.MouseEvent, href: string) => {
    const hash = href.includes("#") ? href.split("#")[1] : null;
    if (hash && pathname === "/") {
      const el = document.getElementById(hash);
      if (el) {
        e.preventDefault();
        const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 80);
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  const mapPins = [
    { cx: 360, cy: 230, label: "UAE", labelY: 244, delay: "0s" },
    { cx: 520, cy: 250, label: "KERALA", labelY: 264, delay: "1.5s" },
    { cx: 610, cy: 215, label: "THAILAND", labelY: 229, delay: "3s" },
    { cx: 740, cy: 265, label: "SINGAPORE", labelY: 279, delay: "4.5s" },
    { cx: 860, cy: 290, label: "VIETNAM", labelY: 304, delay: "6s" },
  ];

  return (
    <footer
      style={{
        position: "relative",
        backgroundColor: "#070B12",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        padding: "var(--section-gap) 24px 60px 24px",
        overflow: "hidden",
        zIndex: 10,
      }}
    >
      {/* Background SVG Route Map & Stamps */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          pointerEvents: "none",
          zIndex: 0,
          opacity: 0.85,
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: "-25%",
            right: "-10%",
            width: "600px",
            height: "600px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(20, 184, 166, 0.14) 0%, rgba(230, 194, 109, 0.05) 50%, transparent 100%)",
            filter: "blur(80px)",
          }}
        />
        <svg viewBox="0 0 1000 600" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", display: "block" }}>
          <g stroke="rgba(255, 255, 255, 0.06)" strokeWidth="0.5" strokeDasharray="1.5 10" fill="none">
            {[60, 160, 260, 360, 460, 560].map((y) => (
              <line key={y} x1="20" y1={y} x2="980" y2={y} />
            ))}
            {[100, 250, 400, 550, 700, 850].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="580" />
            ))}
          </g>

          <g transform="translate(100, 70) rotate(-12)" opacity="0.18" stroke="rgba(230, 194, 109, 0.9)" strokeWidth="0.6" fill="none">
            <circle cx="0" cy="0" r="26" />
            <circle cx="0" cy="0" r="22" strokeDasharray="1.5 1.5" />
            <text x="0" y="-8" textAnchor="middle" fontSize="4.2" fill="#F7F5EF" stroke="none" fontFamily="var(--font-sans)">UNIWAY TRAVEL</text>
            <text x="0" y="1" textAnchor="middle" fontSize="4" fill="#E6C26D" stroke="none" fontFamily="var(--font-sans)">★ COK · DXB ★</text>
            <text x="0" y="9" textAnchor="middle" fontSize="3.8" fill="#F7F5EF" stroke="none" fontFamily="var(--font-mono)">ENTRY 2026</text>
          </g>

          <g transform="translate(120, 480) rotate(15)" opacity="0.15" stroke="rgba(45, 212, 191, 0.85)" strokeWidth="0.6" fill="none">
            <polygon points="-22,-20 22,-20 28,-10 28,10 22,20 -22,20 -28,10 -28,-10" />
            <text x="0" y="-7" textAnchor="middle" fontSize="4" fill="#F7F5EF" stroke="none" fontFamily="var(--font-sans)">KERALA HUB</text>
            <text x="0" y="2" textAnchor="middle" fontSize="4.8" fill="#2DD4BF" stroke="none" fontFamily="var(--font-sans)">B2C &amp; B2B</text>
            <text x="0" y="10" textAnchor="middle" fontSize="3.5" fill="#F7F5EF" stroke="none" fontFamily="var(--font-mono)">GLOBAL B2C</text>
          </g>

          <g className="footer-compass-spin" style={{ transformOrigin: "250px 300px" }}>
            <circle cx="250" cy="300" r="130" stroke="rgba(230, 194, 109, 0.16)" strokeWidth="0.8" fill="none" />
            <circle cx="250" cy="300" r="118" stroke="rgba(247, 245, 239, 0.12)" strokeWidth="0.6" strokeDasharray="3 3" fill="none" />
            <circle cx="250" cy="300" r="80" stroke="rgba(247, 245, 239, 0.12)" strokeWidth="0.8" fill="none" />
            <text x="250" y="180" textAnchor="middle" fontSize="10" fill="rgba(243, 217, 139, 0.55)" fontFamily="var(--font-sans)">N</text>
            <text x="250" y="430" textAnchor="middle" fontSize="10" fill="rgba(247, 245, 239, 0.4)" fontFamily="var(--font-sans)">S</text>
            <text x="130" y="303" textAnchor="middle" fontSize="10" fill="rgba(247, 245, 239, 0.4)" fontFamily="var(--font-sans)">W</text>
            <text x="370" y="303" textAnchor="middle" fontSize="10" fill="rgba(247, 245, 239, 0.4)" fontFamily="var(--font-sans)">E</text>
            <path d="M 250,210 L 254,300 L 250,312 L 246,300 Z" fill="none" stroke="rgba(230, 194, 109, 0.35)" strokeWidth="0.8" />
            <path d="M 250,390 L 254,300 L 250,288 L 246,300 Z" fill="none" stroke="rgba(247, 245, 239, 0.16)" strokeWidth="0.8" />
          </g>

          <path
            d="M 250,300 C 290,260 320,235 360,230 C 420,225 470,255 520,250 C 565,245 585,220 610,215 C 660,205 700,260 740,265 C 790,275 830,285 860,290"
            fill="none"
            stroke="rgba(247, 245, 239, 0.16)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
          />
          <path
            d="M 360,230 C 420,225 470,255 520,250 C 565,245 585,220 610,215 C 660,205 700,260 740,265 C 790,275 830,285 860,290"
            fill="none"
            stroke="#E6C26D"
            strokeWidth="1.2"
            strokeDasharray="1500"
            strokeDashoffset="1500"
            style={{ animation: "drawRoute 12s infinite linear", filter: "drop-shadow(0 0 3px rgba(230, 194, 109, 0.6))" }}
          />

          {mapPins.map((pin) => (
            <g key={pin.label}>
              <circle cx={pin.cx} cy={pin.cy} r="2.5" fill="none" stroke="#2DD4BF" strokeWidth="1">
                <animate attributeName="r" values="2.5;7.5;2.5" dur="3s" repeatCount="indefinite" begin={pin.delay} />
                <animate attributeName="opacity" values="0.8;0;0.8" dur="3s" repeatCount="indefinite" begin={pin.delay} />
              </circle>
              <circle cx={pin.cx} cy={pin.cy} r="2.5" fill="#E6C26D" />
              <text x={pin.cx} y={pin.labelY} textAnchor="middle" fontSize="6.5" fill="rgba(247, 245, 239, 0.55)" fontFamily="var(--font-sans)" fontWeight="500" letterSpacing="0.08em">
                {pin.label}
              </text>
            </g>
          ))}
        </svg>

        <div
          style={{
            position: "absolute",
            bottom: "-45px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            textAlign: "center",
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1.9rem, 8.2vw, 7.4rem)",
            fontWeight: 900,
            letterSpacing: "0.12em",
            color: "transparent",
            WebkitTextStroke: "1px rgba(255, 255, 255, 0.07)",
            whiteSpace: "nowrap",
            userSelect: "none",
            zIndex: 1,
          }}
        >
          UNIWAY TRAVEL
        </div>
      </div>

      {isDubaiDmc ? (
        <div
          style={{
            position: "relative",
            maxWidth: "1280px",
            margin: "0 auto 60px auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "48px",
            zIndex: 2,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "420px" }}>
            <div>
              <BrandLogoBadge size="md" className="header-logo-badge" />
            </div>
            <div style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 500, color: "#F7F5EF" }}>
              B2C Luxury &amp; Holiday Experiences — Dubai &amp; UAE
            </div>
            <p style={{ fontSize: "0.86rem", lineHeight: 1.6, color: "rgba(247, 245, 239, 0.68)" }}>
              Direct-to-traveller luxury stays, private desert escapes, airport chauffeur transfers, and curated UAE itineraries (B2B trade desk available exclusively for Kerala partners).
            </p>
            <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    color: "rgba(247, 245, 239, 0.78)",
                    backgroundColor: "rgba(255, 255, 255, 0.06)",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "480px" }}>
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", color: "#F7F5EF", textTransform: "uppercase", marginBottom: "4px" }}>
                Kerala Head Office
              </h3>
              <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "rgba(94, 234, 212, 0.85)", textTransform: "uppercase", letterSpacing: "1.2px" }}>
                Uniway Travel — Kerala, India
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.86rem", color: "rgba(247, 245, 239, 0.78)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                <MapPin size={16} style={{ color: "#E6C26D", marginTop: "3px", flexShrink: 0 }} />
                <div>
                  <div>Thalavady, Alappuzha</div>
                  <div>Kerala, India</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <CallIcon size={15} style={{ color: "#E6C26D", flexShrink: 0 }} />
                <a href="tel:+919745252952" style={{ color: "rgba(247, 245, 239, 0.85)", textDecoration: "none" }}>+91 97452 52952</a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <WhatsAppIcon size={16} style={{ flexShrink: 0 }} />
                <a href="https://wa.me/919745252952" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(247, 245, 239, 0.85)", textDecoration: "none" }}>
                  +91 97452 52952 (WhatsApp)
                </a>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <Mail size={16} style={{ color: "#E6C26D", flexShrink: 0 }} />
                <a href="mailto:uniwaytravel@gmail.com" style={{ color: "rgba(247, 245, 239, 0.78)", textDecoration: "none" }}>uniwaytravel@gmail.com</a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className="footer-directory-grid"
          style={{
            position: "relative",
            maxWidth: "1240px",
            margin: "0 auto 60px auto",
            gap: "40px",
            zIndex: 2,
          }}
        >
          {/* Col 1: Brand & Social */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <BrandLogoBadge size="md" className="header-logo-badge" />
            </div>
            <p style={{ fontSize: "0.86rem", lineHeight: 1.6, color: "rgba(247, 245, 239, 0.72)", maxWidth: "300px" }}>
              {siteSettings.footerDescription}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.86rem" }}>
              <a href={siteSettings.phoneHref} style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#F3D98B", textDecoration: "none", fontWeight: 600 }}>
                <CallIcon size={15} /> {siteSettings.phoneDisplay}
              </a>
              <a href={waHref} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: "8px", color: "#2DD4BF", textDecoration: "none", fontWeight: 500 }}>
                <WhatsAppIcon size={16} /> Chat on WhatsApp
              </a>
            </div>
            <div style={{ display: "flex", gap: "12px", marginTop: "4px" }}>
              {enabledSocials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="hover:!text-[#F7F5EF] hover:!bg-white/15 hover:!border-[#E6C26D] hover:-translate-y-0.5"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    color: "rgba(247, 245, 239, 0.78)",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    transition: "all 0.3s ease",
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Destinations */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 500, letterSpacing: "0.05em", color: "#F7F5EF" }}>
              Destinations
            </h3>
            <ul style={{ listStyle: "none", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 18px" }}>
              {navDestinations.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href={`/destinations/#destination-${dest.id}`}
                    onClick={(e) => {
                      if (pathname.startsWith("/destinations")) {
                        e.preventDefault();
                        window.location.hash = `#destination-${dest.id}`;
                        window.dispatchEvent(new Event("hashchange"));
                      }
                    }}
                    className="hover:!text-[#F3D98B] hover:translate-x-1"
                    style={{
                      fontSize: "0.84rem",
                      color: "rgba(247, 245, 239, 0.68)",
                      textDecoration: "none",
                      transition: "all 0.25s ease",
                      display: "inline-block",
                    }}
                  >
                    {dest.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1rem", fontWeight: 500, letterSpacing: "0.05em", color: "#F7F5EF" }}>
              Company
            </h3>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { name: "Home", href: "/" },
                { name: "About", href: "/about/" },
                { name: "Destinations", href: "/destinations/" },
                { name: "Holiday Packages", href: "/packages/" },
                { name: "Contact", href: "/contact/" },
                { name: "Our Expertise", href: "/#services" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={(e) => handleHashNav(e, item.href)}
                    className="hover:!text-[#F3D98B] hover:translate-x-1"
                    style={{
                      fontSize: "0.84rem",
                      color: "rgba(247, 245, 239, 0.68)",
                      textDecoration: "none",
                      transition: "all 0.25s ease",
                      display: "inline-block",
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Office (Kerala Only) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", fontWeight: 500, letterSpacing: "0.05em", color: "#F7F5EF" }}>
              {siteSettings.officeTitle}
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <div style={{ fontSize: "0.84rem", color: "rgba(247, 245, 239, 0.78)", lineHeight: 1.55 }}>
                {siteSettings.officeAddress}
                <span style={{ fontSize: "0.62rem", color: "#5EEAD4", marginLeft: "6px", verticalAlign: "super" }}>
                  HQ
                </span>
              </div>
              <div style={{ fontSize: "0.82rem", color: "rgba(247, 245, 239, 0.65)", lineHeight: 1.55 }}>
                {siteSettings.officeRegionNote}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Legal Bar */}
      <div
        style={{
          position: "relative",
          maxWidth: "1240px",
          margin: "0 auto",
          paddingTop: "24px",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: "0.78rem", color: "rgba(247, 245, 239, 0.5)" }}>
          {siteSettings.copyrightText}
        </div>
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
          <Link href="/privacy/" style={{ fontSize: "0.78rem", color: "rgba(247, 245, 239, 0.5)", textDecoration: "none" }} className="hover:!text-[#F3D98B]">
            Privacy Policy
          </Link>
          <Link href="/terms/" style={{ fontSize: "0.78rem", color: "rgba(247, 245, 239, 0.5)", textDecoration: "none" }} className="hover:!text-[#F3D98B]">
            {isDubaiDmc ? "Booking Terms" : "Terms of Service"}
          </Link>
          {isDubaiDmc ? (
            <Link href="/contact/" style={{ fontSize: "0.78rem", color: "rgba(247, 245, 239, 0.5)", textDecoration: "none" }} className="hover:!text-[#F3D98B]">
              Contact Us
            </Link>
          ) : (
            <button
              type="button"
              onClick={onOpenCookies}
              style={{ fontSize: "0.78rem", color: "rgba(247, 245, 239, 0.5)", background: "none", border: "none", padding: 0 }}
              className="hover:!text-[#F3D98B]"
            >
              Cookie Settings
            </button>
          )}
        </div>
      </div>

      {showTop && (
        <button
          type="button"
          aria-label="Scroll to top"
          className="footer-back-to-top"
          onClick={() => {
            const l = (window as unknown as { __uniwayLenis?: { scrollTo: (t: number) => void } }).__uniwayLenis;
            if (l) l.scrollTo(0);
            else window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          style={{
            position: "fixed",
            bottom: "30px",
            right: "30px",
            width: "46px",
            height: "46px",
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.12)",
            backdropFilter: "blur(18px)",
            border: "1px solid rgba(255, 255, 255, 0.25)",
            color: "#F7F5EF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999,
            boxShadow: "0px 6px 20px rgba(0, 0, 0, 0.45)",
            transition: "all 0.25s ease",
          }}
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      )}
    </footer>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");
  const isHomeRoute = pathname === "/";
  const { siteSettings, homePage } = useSiteContent();
  const shouldRenderPreloader =
    !isAdminRoute &&
    !siteSettings.maintenanceMode &&
    Boolean(siteSettings.showLoader);
  const [loaderPhase, setLoaderPhase] = useState<PreloaderPhase>(
    shouldRenderPreloader ? "loading" : "done"
  );
  const [heroMediaReady, setHeroMediaReady] = useState<boolean>(!isHomeRoute);
  const [pageReady, setPageReady] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);
  const [welcomeMounted, setWelcomeMounted] = useState<boolean>(false);
  const [welcomeManaged, setWelcomeManaged] = useState<boolean>(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);

  const reportHeroMediaReady = useCallback(() => {
    setHeroMediaReady(true);
  }, []);

  const preloaderFinished = loaderPhase === "done";

  const preloaderContextValue = useMemo(
    () => ({
      preloaderPhase: loaderPhase,
      preloaderFinished,
      reportHeroMediaReady,
    }),
    [loaderPhase, preloaderFinished, reportHeroMediaReady]
  );

  const welcomeBannerSrc =
    homePage.hero.fallbackPoster ||
    homePage.hero.desktopVideos[0]?.poster ||
    "/images/destinations/maldives.jpg";

  useEffect(() => {
    if (isAdminRoute) return;
    let vid = "";
    try {
      vid = window.sessionStorage.getItem("uniway_vid") || "";
      if (!vid) {
        vid =
          typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        window.sessionStorage.setItem("uniway_vid", vid);
      }
    } catch {
      vid = `v-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    }

    const ping = () => {
      if (document.visibilityState === "hidden") return;
      fetch("/api/presence/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: vid, path: pathname || "/" }),
        keepalive: true,
      }).catch(() => {});
    };

    ping();
    const timer = window.setInterval(ping, 20_000);
    const onVis = () => {
      if (document.visibilityState === "visible") ping();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [isAdminRoute, pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!shouldRenderPreloader) {
      setLoaderPhase("done");
      setWelcomeMounted(false);
    }
  }, [shouldRenderPreloader]);

  // Lock scrolling while loader or welcome screen is active, then restore
  useEffect(() => {
    if (isAdminRoute || loaderPhase === "done") return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const lenis = (window as unknown as { __uniwayLenis?: Lenis }).__uniwayLenis;
    lenis?.stop();

    return () => {
      html.style.overflow = prevOverflow;
      const activeLenis = (window as unknown as { __uniwayLenis?: Lenis }).__uniwayLenis;
      activeLenis?.start();
    };
  }, [isAdminRoute, loaderPhase]);

  // Initialize Lenis smooth scrolling across Desktop (wheel) and Mobile (syncTouch)
  useEffect(() => {
    if (isAdminRoute) return;
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchInertiaExponent: 1.55,
      touchMultiplier: 1.1,
      overscroll: false,
    });
    (window as unknown as { __uniwayLenis?: Lenis }).__uniwayLenis = lenis;
    if (loaderPhase !== "done") {
      lenis.stop();
    }

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      delete (window as unknown as { __uniwayLenis?: Lenis }).__uniwayLenis;
      lenis.destroy();
    };
  }, [isAdminRoute]);

  useEffect(() => {
    const lenis = (window as unknown as { __uniwayLenis?: Lenis }).__uniwayLenis;
    if (lenis) {
      if (!window.location.hash) {
        lenis.scrollTo(0, { immediate: true });
      }
      requestAnimationFrame(() => lenis.resize());
    } else if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  // First-screen readiness gate: fonts + above-the-fold images (+ primary hero video on Home)
  useEffect(() => {
    if (loaderPhase !== "loading") return;
    if (isAdminRoute || !siteSettings.showLoader || siteSettings.maintenanceMode) {
      setLoaderPhase("done");
      return;
    }
    if (isHomeRoute && !heroMediaReady) {
      return;
    }

    let cancelled = false;

    const fontsReadyPromise =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    const firstScreenImgs = Array.from(
      document.querySelectorAll<HTMLImageElement>(
        "#barloader img, header.header-container img, main section:first-of-type img"
      )
    );

    const welcomeBgProbe = isHomeRoute
      ? (() => {
          const probe = new Image();
          probe.src = "/images/destinations_hero.jpg";
          return waitForImageReady(probe);
        })()
      : Promise.resolve();

    Promise.all([fontsReadyPromise, welcomeBgProbe, ...firstScreenImgs.map(waitForImageReady)]).then(() => {
      if (!cancelled) {
        setPageReady(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [loaderPhase, heroMediaReady, isAdminRoute, isHomeRoute, siteSettings.showLoader, siteSettings.maintenanceMode]);

  const canShowWelcome = useCallback(() => {
    if (!isHomeRoute || reducedMotion) return false;
    try {
      if (sessionStorage.getItem("uniway_welcome_seen") === "1") {
        return false;
      }
      const navEntry = performance.getEntriesByType?.("navigation")?.[0] as
        | PerformanceNavigationTiming
        | undefined;
      if (navEntry?.type === "reload") {
        return false;
      }
    } catch {
      // Ignore storage access errors
    }
    return true;
  }, [isHomeRoute, reducedMotion]);

  const handleLoaderBeforeExit = useCallback(() => {
    if (canShowWelcome()) {
      setWelcomeMounted(true);
    }
    setLoaderPhase((prev) => (prev === "loading" ? "exiting" : prev));
  }, [canShowWelcome]);

  const handleLoaderDone = useCallback(() => {
    if (canShowWelcome()) {
      try {
        sessionStorage.setItem("uniway_welcome_seen", "1");
      } catch {
        // Ignore storage errors
      }
      setWelcomeMounted(true);
      setWelcomeManaged(true);
      setLoaderPhase("welcome");
    } else {
      setLoaderPhase("done");
    }
  }, [canShowWelcome]);

  const handleWelcomeComplete = useCallback(() => {
    setWelcomeMounted(false);
    setLoaderPhase("done");
  }, []);

  // Orchestrate "MY PAGE COMES IN" once WELCOME starts, cleaning up after 3500ms
  useEffect(() => {
    if (loaderPhase !== "welcome" || !isHomeRoute || reducedMotion) return;
    return runPageEntranceAnimations(() => {
      setWelcomeManaged(false);
    });
  }, [loaderPhase, isHomeRoute, reducedMotion]);

  useEffect(() => {
    if (isAdminRoute) return;
    const onMouseMove = (e: MouseEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, [isAdminRoute]);

  // Universal scroll-reveal + staggered text animation across EVERY page and dynamic sub-views
  useEffect(() => {
    if (isAdminRoute) return;
    const mainEl = document.querySelector("main");
    if (!mainEl) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    const registerTargets = () => {
      const sections = Array.from(mainEl.querySelectorAll("section:not(:first-child)"));
      sections.forEach((el) => {
        if (el.id === "destinations" || el.hasAttribute("data-no-reveal")) return;
        if (!el.classList.contains("reveal-section")) {
          el.classList.add("reveal-section");
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.88 && rect.bottom > 0) {
            el.classList.add("is-visible");
          } else {
            io.observe(el);
          }
        }
      });

      const textEls = Array.from(
        mainEl.querySelectorAll("h1, h2, h3, h4, p, blockquote, li, .editorial-badge, .expertise-pill, .dmc-eyebrow-badge, .dmc-section-pill")
      );
      textEls.forEach((el, idx) => {
        if (
          el.closest(".partners-marquee-track") ||
          el.closest(".testimonials-marquee-track") ||
          el.closest(".smooth-accordion") ||
          el.closest(".book-spread-viewport") ||
          el.closest(".book-mobile-flip-viewport") ||
          el.closest(".uniway-storybook-section") ||
          el.classList.contains("hero-stagger-1") ||
          el.classList.contains("hero-stagger-2") ||
          el.classList.contains("hero-stagger-3") ||
          el.closest("[aria-hidden='true']")
        ) {
          return;
        }
        if (!el.classList.contains("uniway-text-reveal")) {
          const rect = el.getBoundingClientRect();
          if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
            el.classList.add("uniway-text-reveal", "is-visible");
            (el as HTMLElement).style.setProperty("--reveal-delay", "0ms");
          } else {
            el.classList.add("uniway-text-reveal");
            const delay = (idx % 3) * 35;
            (el as HTMLElement).style.setProperty("--reveal-delay", `${delay}ms`);
            io.observe(el);
          }
        }
      });
    };

    registerTargets();

    const mo = new MutationObserver((mutations) => {
      if (mutations.some((m) => m.addedNodes.length > 0)) {
        registerTargets();
      }
    });
    mo.observe(mainEl, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  if (isAdminRoute) {
    return (
      <div style={{ width: "100%", minHeight: "100dvh", backgroundColor: "#070B12", colorScheme: "dark", color: "#F7F5EF" }}>
        {children}
      </div>
    );
  }

  if (siteSettings.maintenanceMode) {
    const waHref = `https://wa.me/${siteSettings.whatsappNumber.replace(/\D/g, "")}`;
    return (
      <div style={{ minHeight: "100dvh", backgroundColor: "#070B12", color: "#F7F5EF", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "32px 20px", position: "relative" }}>
        <div className="editorial-grid-bg" />
        <div style={{ position: "relative", zIndex: 2, maxWidth: "560px", padding: "36px 28px", borderRadius: "24px", background: "linear-gradient(145deg, rgba(16, 26, 42, 0.88), rgba(8, 13, 22, 0.96))", border: "1px solid rgba(255,255,255,0.16)", boxShadow: "0 24px 70px rgba(0,0,0,0.65)" }}>
          <div style={{ marginBottom: "24px" }}>
            <BrandLogoBadge size="md" />
          </div>
          <span className="editorial-badge" style={{ marginBottom: "14px" }}>
            <span className="expertise-pill-dot" />
            Scheduled Update
          </span>
          <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", color: "#FFFFFF", marginBottom: "12px" }}>
            Refreshing Curated Escapes
          </h1>
          <p style={{ fontSize: "0.95rem", lineHeight: 1.7, color: "rgba(247,245,239,0.78)", marginBottom: "24px" }}>
            {siteSettings.maintenanceMessage}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
            <a href={siteSettings.phoneHref} className="uniway-btn">
              <span>Call {siteSettings.phoneDisplay}</span>
              <span className="uniway-btn-orb"><CallIcon size={14} /></span>
            </a>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="uniway-btn-glass">
              <span>WhatsApp Desk</span>
              <span className="uniway-btn-orb"><WhatsAppIcon size={15} useCurrentColor /></span>
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <PreloaderContext.Provider value={preloaderContextValue}>
      <div
        data-preloader-state={
          loaderPhase === "loading" || loaderPhase === "exiting" ? "pending" : "ready"
        }
        data-welcome-active={welcomeManaged ? "true" : undefined}
        style={{ width: "100%", minHeight: "100dvh", backgroundColor: "#070B12", colorScheme: "dark", overflowX: "clip", position: "relative" }}
      >
        {(loaderPhase === "loading" || loaderPhase === "exiting") && siteSettings.showLoader && (
          <GlowBarLoader
            pageReady={pageReady}
            reducedMotion={reducedMotion}
            onBeforeExit={handleLoaderBeforeExit}
            onDone={handleLoaderDone}
          />
        )}
        {welcomeMounted && !reducedMotion && (
          <WelcomeOverlay
            started={loaderPhase === "welcome"}
            bannerImageSrc={welcomeBannerSrc}
            onComplete={handleWelcomeComplete}
          />
        )}
      {siteSettings.announcementBar?.enabled && (
        <div
          style={{
            position: "relative",
            zIndex: 1002,
            background: "linear-gradient(90deg, rgba(16, 26, 42, 0.96), rgba(20, 184, 166, 0.24), rgba(16, 26, 42, 0.96))",
            borderBottom: "1px solid rgba(94, 234, 212, 0.3)",
            padding: "8px 16px",
            textAlign: "center",
            fontSize: "0.78rem",
            color: "#F7F5EF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <span>{siteSettings.announcementBar.text}</span>
          {siteSettings.announcementBar.linkLabel && (
            <Link href={siteSettings.announcementBar.linkHref || "/contact/"} style={{ color: "#F3D98B", fontWeight: 700, textDecoration: "underline" }}>
              {siteSettings.announcementBar.linkLabel} →
            </Link>
          )}
        </div>
      )}
      <Header />
      <div className="film-grain" />
      <div className="cursor-glow" />
      <main key={pathname} className="uniway-page-transition" style={{ width: "100%", position: "relative" }}>
        {children}
      </main>
      <Footer onOpenCookies={() => setCookieModalOpen(true)} />

      {cookieModalOpen && (
        <div
          onClick={() => setCookieModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(7, 11, 18, 0.8)",
            backdropFilter: "blur(12px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "linear-gradient(145deg, rgba(16, 26, 42, 0.94), rgba(9, 15, 26, 0.98))",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              borderRadius: "20px",
              maxWidth: "460px",
              width: "100%",
              padding: "32px",
              boxShadow: "0 24px 60px rgba(0, 0, 0, 0.8)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", color: "#F7F5EF" }}>Cookie Settings</h3>
              <button type="button" onClick={() => setCookieModalOpen(false)} style={{ background: "none", border: "none", color: "rgba(247,245,239,0.55)" }}>
                <X size={18} />
              </button>
            </div>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.6, color: "rgba(247,245,239,0.74)", marginBottom: "20px" }}>
              We use essential session storage and analytics preferences to maintain smooth navigation and tailor your holiday browsing experience with Uniway Travel.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "12px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backgroundColor: "transparent",
                  color: "#F7F5EF",
                  fontSize: "0.8rem",
                }}
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="uniway-btn"
                style={{ padding: "8px 14px 8px 18px" }}
              >
                <span>Accept All</span>
                <span className="uniway-btn-orb"><ArrowRight size={14} /></span>
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </PreloaderContext.Provider>
  );
}

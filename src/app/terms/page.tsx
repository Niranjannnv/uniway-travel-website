"use client";

import React, { useEffect, useState } from "react";
import {
  AlertTriangle,
  BadgeDollarSign,
  ClipboardList,
  Globe,
  HelpCircle,
  Scale,
  ShieldAlert,
  UserCheck,
} from "lucide-react";

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    label: "1. Acceptance of Terms",
    icon: ClipboardList,
    title: "Acceptance of Terms & Conditions",
    content: (
      <>
        <p className="editorial-paragraph">
          Welcome to Uniway Travel. These Terms of Service (&ldquo;Terms&rdquo;) govern all B2C holiday bookings across Dubai &amp; UAE, Vietnam, Thailand, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka, as well as B2B agency engagements exclusively in Kerala.
        </p>
        <p className="editorial-paragraph">
          By requesting a quote, confirming a holiday reservation, or accessing this website, you agree to these Terms.
        </p>
      </>
    ),
  },
  {
    id: "bookings",
    label: "2. Bookings & Payments",
    icon: BadgeDollarSign,
    title: "Reservations, Deposits & Billing",
    content: (
      <>
        <p className="editorial-paragraph">
          Standard booking terms apply to flights, resorts, private villas, and transfers:
        </p>
        <ul className="premium-policy-list">
          <li>
            <strong>Proposals &amp; Availability:</strong> Quoted rates depend on room/flight inventory at confirmation time.
          </li>
          <li>
            <strong>Deposit Schedule:</strong> Typically 30% booking deposit upon confirmation unless full prepayment is mandated by an airline or peak-season resort.
          </li>
          <li>
            <strong>Final Balance:</strong> Payable 30 days prior to departure unless noted otherwise in your booking voucher.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "cancellations",
    label: "3. Cancellation & Refunds",
    icon: AlertTriangle,
    title: "Cancellations & Refunds",
    content: (
      <>
        <p className="editorial-paragraph">
          Because holiday packages incorporate third-party airlines, hotels, and marine transfer providers, cancellations follow supplier policies communicated clearly in advance of payment.
        </p>
      </>
    ),
  },
  {
    id: "obligations",
    label: "4. Client Responsibilities",
    icon: UserCheck,
    title: "Passports, Visas & Travel Readiness",
    content: (
      <>
        <p className="editorial-paragraph">
          Travelers must ensure passports carry at least 6 months validity beyond return dates and meet entry/visa mandates for all destination countries.
        </p>
      </>
    ),
  },
  {
    id: "liability",
    label: "5. Limitation of Liability",
    icon: ShieldAlert,
    title: "Liability & Travel Insurance",
    content: (
      <>
        <p className="editorial-paragraph">
          Uniway Travel carefully vets partner hotels, cruise operators, and drivers across all 9 destinations, and strongly recommends comprehensive international travel insurance covering medical emergencies and trip disruptions.
        </p>
      </>
    ),
  },
  {
    id: "intellectual",
    label: "6. Intellectual Property",
    icon: Globe,
    title: "Proprietary Brand & Itineraries",
    content: (
      <>
        <p className="editorial-paragraph">
          The Uniway Travel logo, custom itineraries, and site media are proprietary property and may not be republished without prior written permission.
        </p>
      </>
    ),
  },
  {
    id: "governing",
    label: "7. Governing Law",
    icon: Scale,
    title: "Governing Law & Jurisdiction",
    content: (
      <>
        <p className="editorial-paragraph">
          These Terms are governed by the applicable laws of India (Ernakulam / Kerala courts for Kerala B2B and B2C contracts) and the Emirate of Dubai where local UAE holiday services apply.
        </p>
      </>
    ),
  },
  {
    id: "help",
    label: "8. Queries & Contact",
    icon: HelpCircle,
    title: "Legal & Booking Compliance",
    content: (
      <>
        <p className="editorial-paragraph">
          Questions regarding booking terms or Kerala B2B partner agreements may be directed to:
        </p>
        <div
          style={{
            marginTop: "20px",
            backgroundColor: "rgba(20, 184, 166, 0.12)",
            border: "1px solid rgba(230, 194, 109, 0.28)",
            borderRadius: "12px",
            padding: "20px",
            fontFamily: "var(--font-sans)",
            fontSize: "0.9rem",
            lineHeight: 1.6,
            color: "rgba(245, 242, 236, 0.8)",
          }}
        >
          <strong>Uniway Travel Compliance Desk</strong>
          <br />
          Thalavady, Alappuzha, Kerala, India
          <br />
          Email:{" "}
          <a href="mailto:legal@uniwaytravel.com" style={{ color: "#D4AF37", textDecoration: "none" }}>
            legal@uniwaytravel.com
          </a>
          <br />
          Phone: +91 97452 52952
        </div>
      </>
    ),
  },
];

export default function TermsOfServicePage() {
  const [activeId, setActiveId] = useState("acceptance");

  useEffect(() => {
    document.title = "Terms of Service | Uniway Travel";
    window.scrollTo(0, 0);
  }, []);

  const currentSection =
    TERMS_SECTIONS.find((s) => s.id === activeId) || TERMS_SECTIONS[0];

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden", boxSizing: "border-box" }}>
      <style>{`
        .legal-layout-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 48px;
          align-items: start;
          margin-top: 48px;
        }
        .legal-sidebar {
          position: sticky;
          top: 110px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          background: rgba(16, 26, 42, 0.72);
          backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 18px;
          padding: 14px;
        }
        .legal-tab-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          text-align: left;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          color: rgba(247, 245, 239, 0.7);
          font-family: var(--font-sans);
          font-size: 0.86rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        .legal-tab-btn:hover { color: #F7F5EF; background: rgba(255, 255, 255, 0.06); }
        .legal-tab-btn.is-active {
          color: #F3D98B;
          background: rgba(20, 184, 166, 0.18);
          border-color: rgba(230, 194, 109, 0.45);
        }
        .legal-content-card {
          background: linear-gradient(135deg, rgba(16, 26, 42, 0.72) 0%, rgba(8, 13, 22, 0.92) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 22px;
          padding: clamp(28px, 4vw, 48px);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 60px rgba(0, 0, 0, 0.5);
        }
        .editorial-paragraph {
          font-family: var(--font-sans);
          font-size: 1.05rem;
          line-height: 1.75;
          color: rgba(247, 245, 239, 0.78);
          margin-bottom: 20px;
        }
        @media (max-width: 991px) {
          .legal-layout-grid { grid-template-columns: 1fr; gap: 28px; }
          .legal-sidebar { position: static; flex-direction: row; flex-wrap: wrap; }
          .legal-tab-btn { width: auto; }
        }
      `}</style>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "58%",
          height: "460px",
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 70%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 70%)",
        }}
      >
        <img
          src="/images/destinations_hero.jpg"
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.36,
            WebkitMaskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 75%, transparent 100%)",
          }}
        />
      </div>

      <div className="editorial-grid-bg" style={{ zIndex: 1 }} />

      <div style={{ position: "relative", zIndex: 3, maxWidth: "1200px", margin: "0 auto", padding: "155px 24px 120px" }}>
        <span className="editorial-badge">
          <span className="expertise-pill-dot" />
          Legal Governance
        </span>

        <h1 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.4rem, 5vw, 4rem)", fontWeight: 500, color: "#F7F5EF", margin: "0 0 12px 0" }}>
          Terms of Service
        </h1>
        <p style={{ fontSize: "1rem", color: "rgba(247, 245, 239, 0.68)", maxWidth: "660px", margin: 0, lineHeight: 1.65 }}>
          Commercial conditions covering Uniway Travel direct B2C holiday packages and Kerala-exclusive B2B trade agreements.
        </p>

        <div className="legal-layout-grid">
          <aside className="legal-sidebar" aria-label="Terms of service sections">
            {TERMS_SECTIONS.map((sec) => {
              const Icon = sec.icon;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => setActiveId(sec.id)}
                  className={`legal-tab-btn ${activeId === sec.id ? "is-active" : ""}`}
                >
                  <Icon size={16} style={{ color: activeId === sec.id ? "#E6C26D" : "rgba(247, 245, 239, 0.45)", flexShrink: 0 }} />
                  <span>{sec.label}</span>
                </button>
              );
            })}
          </aside>

          <div className="legal-content-card">
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px", paddingBottom: "20px", borderBottom: "1px solid rgba(255, 255, 255, 0.14)" }}>
              <currentSection.icon size={22} style={{ color: "#E6C26D" }} />
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 500, margin: 0, color: "#F7F5EF" }}>
                {currentSection.title}
              </h2>
            </div>
            {currentSection.content}
          </div>
        </div>
      </div>
    </div>
  );
}

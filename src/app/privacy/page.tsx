"use client";

import React, { useEffect, useState } from "react";
import { Database, Eye, Globe, Key, Lock, Mail, Shield, UserCheck } from "lucide-react";

const PRIVACY_SECTIONS = [
  {
    id: "overview",
    label: "1. Overview",
    icon: Shield,
    title: "Privacy Overview",
    content: (
      <>
        <p className="editorial-paragraph">
          At Uniway Travel, we orchestrate tailor-made B2C holidays across Dubai &amp; UAE, Vietnam, Thailand, Maldives, Indonesia, Malaysia, Singapore, Nepal, and Sri Lanka—alongside dedicated B2C &amp; B2B partner operations exclusively in Kerala. We uphold strict standards of data protection, privacy, and confidentiality.
        </p>
        <p className="editorial-paragraph">
          This Privacy Policy explains how Uniway Travel collects, processes, uses, and protects your personal information in compliance with GDPR, UAE Data Protection Laws, India’s Digital Personal Data Protection Act (DPDPA), and applicable international privacy regulations.
        </p>
      </>
    ),
  },
  {
    id: "collection",
    label: "2. Information We Collect",
    icon: Database,
    title: "Information We Collect",
    content: (
      <>
        <p className="editorial-paragraph">
          To arrange flights, resorts, visas, seaplane/speedboat transfers, and excursions, we collect only the necessary traveler details:
        </p>
        <ul className="premium-policy-list">
          <li>
            <strong>Identity &amp; Passport Details:</strong> Full name, date of birth, nationality, and passport details needed for flight tickets and hotel check-in.
          </li>
          <li>
            <strong>Contact Information:</strong> Phone/WhatsApp numbers, email addresses, residential address, and emergency contacts.
          </li>
          <li>
            <strong>Travel Preferences:</strong> Seating requests, dietary needs, accessibility notes, and celebration occasions.
          </li>
          <li>
            <strong>Billing &amp; Transaction Details:</strong> Invoicing and payment records for B2C bookings and Kerala B2B accounts.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "usage",
    label: "3. How We Use Data",
    icon: Eye,
    title: "How We Use Your Data",
    content: (
      <>
        <p className="editorial-paragraph">
          Personal data is processed solely for legitimate booking and traveler-support purposes:
        </p>
        <table className="premium-policy-table">
          <thead>
            <tr>
              <th>Purpose of Processing</th>
              <th>Legal Basis</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Executing Bookings:</strong> Confirming resorts, private transfers, island excursions, and airline tickets.
              </td>
              <td>Performance of a Contract</td>
            </tr>
            <tr>
              <td>
                <strong>Traveller Care &amp; Support:</strong> Providing 24/7 holiday concierge assistance before and during travel.
              </td>
              <td>Performance of a Contract</td>
            </tr>
            <tr>
              <td>
                <strong>Curating Custom Itineraries:</strong> Preparing tailored holiday proposals aligned with your preferences.
              </td>
              <td>Legitimate Interest / Consent</td>
            </tr>
            <tr>
              <td>
                <strong>Regulatory Compliance:</strong> Complying with visa, border control, and financial audit requirements.
              </td>
              <td>Legal Obligation</td>
            </tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: "security",
    label: "4. Data Security",
    icon: Lock,
    title: "Securing Your Information",
    content: (
      <>
        <p className="editorial-paragraph">
          Uniway Travel uses encrypted SSL/TLS connections and strict role-based staff access controls to safeguard traveler records, passport copies, and itineraries from unauthorized access.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    label: "5. Sharing & Transfers",
    icon: Globe,
    title: "Third Party Data Sharing",
    content: (
      <>
        <p className="editorial-paragraph">
          We never sell or rent personal data. Necessary traveler details are shared solely with confirmed hotels, airlines, transport providers, and official visa/immigration authorities strictly to fulfill your trip.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    label: "6. Cookies & Logs",
    icon: Key,
    title: "Cookies & Analytics",
    content: (
      <>
        <p className="editorial-paragraph">
          We use essential session storage and optional analytics to maintain smooth navigation across Uniway Travel pages. You may adjust browser cookie preferences at any time via Footer Cookie Settings.
        </p>
      </>
    ),
  },
  {
    id: "rights",
    label: "7. Your Legal Rights",
    icon: UserCheck,
    title: "Your Privacy Rights",
    content: (
      <>
        <p className="editorial-paragraph">
          You may request access to, correction of, restriction of, or deletion of your personal records held by Uniway Travel subject to active travel bookings and statutory record-keeping rules.
        </p>
      </>
    ),
  },
  {
    id: "contact",
    label: "8. Contact Us",
    icon: Mail,
    title: "Contact Our Data Officer",
    content: (
      <>
        <p className="editorial-paragraph">
          For privacy questions or data requests, contact Uniway Travel’s privacy office:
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
          <strong>Uniway Travel Privacy Office</strong>
          <br />
          Thalavady, Alappuzha, Kerala, India
          <br />
          Email:{" "}
          <a href="mailto:privacy@uniwaytravel.com" style={{ color: "#D4AF37", textDecoration: "none" }}>
            privacy@uniwaytravel.com
          </a>
          <br />
          Phone: +91 97452 52952
        </div>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  const [activeId, setActiveId] = useState("overview");

  useEffect(() => {
    document.title = "Privacy Policy | Uniway Travel";
    window.scrollTo(0, 0);
  }, []);

  const currentSection =
    PRIVACY_SECTIONS.find((s) => s.id === activeId) || PRIVACY_SECTIONS[0];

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
          src="/images/about_hero.jpg"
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
          Privacy Policy
        </h1>
        <p style={{ fontSize: "1rem", color: "rgba(247, 245, 239, 0.68)", maxWidth: "660px", margin: 0, lineHeight: 1.65 }}>
          How Uniway Travel protects personal data for B2C travelers worldwide and Kerala B2B partner agencies.
        </p>

        <div className="legal-layout-grid">
          <aside className="legal-sidebar" aria-label="Privacy policy sections">
            {PRIVACY_SECTIONS.map((sec) => {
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

"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Clock, Loader2, Mail, MapPin } from "lucide-react";
import { useSiteContent } from "@/components/SiteContentContext";
import { CallIcon, WhatsAppIcon } from "@/components/BrandIcons";

export default function ContactPage() {
  const { contactPage, siteSettings } = useSiteContent();
  const waDigits = siteSettings.whatsappNumber.replace(/\D/g, "");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    message: "",
    companyWebsite: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = "Full name is required";
    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = "Please enter a valid email address";
    }
    if (!formData.phoneNumber.trim()) errs.phoneNumber = "Phone number is required";
    if (!formData.message.trim()) errs.message = "Message is required";

    setErrors(errs);
    setSubmitError("");
    if (Object.keys(errs).length > 0) return;

    try {
      setSubmitting(true);
      const res = await fetch("/api/enquiries/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source: "contact",
          fullName: formData.fullName,
          email: formData.email,
          phoneNumber: formData.phoneNumber,
          message: formData.message,
          companyWebsite: formData.companyWebsite,
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setSubmitError(json.error || "Unable to send enquiry. Please call or WhatsApp us directly.");
        return;
      }
      setSubmitted(true);
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        message: "",
        companyWebsite: "",
      });
    } catch {
      setSubmitError("Network error while sending enquiry. Please call or WhatsApp us directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#070B12", color: "#F7F5EF", width: "100%", minHeight: "100vh", position: "relative", overflowX: "hidden", boxSizing: "border-box" }}>
      <style>{`
        .premium-input-field {
          background-color: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 14px;
          color: #F7F5EF;
          font-family: var(--font-sans);
          font-size: 0.98rem;
          padding: 16px 20px;
          width: 100%;
          box-sizing: border-box;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
          outline: none;
        }
        .premium-input-field:focus {
          border-color: #5EEAD4;
          background-color: rgba(20, 184, 166, 0.08);
          box-shadow: 0 0 18px rgba(94, 234, 212, 0.18);
        }
        .premium-input-field::placeholder {
          color: rgba(247, 245, 239, 0.36);
        }
        .contact-layout-grid {
          display: grid;
          grid-template-columns: 4.2fr 5.8fr;
          gap: 40px;
          margin-top: 48px;
          align-items: start;
        }
        .editorial-contact-link {
          color: rgba(247, 245, 239, 0.82);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        .editorial-contact-link:hover { color: #5EEAD4; }
        .faq-item-container {
          border: 1px solid rgba(255, 255, 255, 0.09);
          background: rgba(16, 26, 42, 0.36);
          border-radius: 16px;
          padding: 20px 24px;
          transition:
            background-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          overflow: hidden;
        }
        .faq-item-container:hover {
          border-color: rgba(255, 255, 255, 0.18);
          background: rgba(16, 26, 42, 0.52);
        }
        .faq-item-container.is-open {
          background: linear-gradient(135deg, rgba(16, 26, 42, 0.78) 0%, rgba(20, 184, 166, 0.1) 50%, rgba(8, 13, 22, 0.92) 100%);
          border-color: rgba(94, 234, 212, 0.38);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 12px 32px rgba(0, 0, 0, 0.35);
        }
        @media (max-width: 1023px) {
          .contact-layout-grid {
            display: flex;
            flex-direction: column;
            gap: 24px;
            margin-top: 28px;
          }
          .office-info-col,
          .contact-form-col {
            width: 100% !important;
            box-sizing: border-box !important;
          }
          .office-info-col { order: 2; }
          .contact-form-col { order: 1; }
        }
        @media (max-width: 991px) {
          .hero-artwork-container {
            width: 100% !important;
            height: 520px !important;
            right: 0 !important;
            top: 0 !important;
            mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%) !important;
            -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%) !important;
          }
          .hero-artwork-container img { opacity: 0.5 !important; }
        }
      `}</style>

      {/* Grid texture backdrop */}
      <div className="editorial-grid-bg" style={{ zIndex: 1 }} />

      {/* Matching Tropical Beachfront Hospitality Pavilion Hero Image */}
      <div
        className="hero-artwork-container"
        aria-hidden="true"
        style={{
          position: "absolute",
          right: 0,
          top: 0,
          width: "60%",
          height: "600px",
          pointerEvents: "none",
          zIndex: 1,
          overflow: "hidden",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 68%)",
          maskImage: "linear-gradient(to right, transparent 0%, black 68%)",
        }}
      >
        <img
          src={contactPage.heroImage || "/images/contact_hero.jpg"}
          alt="Luxury tropical beachfront hospitality terrace at twilight"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.52,
            WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        />
      </div>

      <div style={{ position: "relative", zIndex: 3, maxWidth: "1200px", margin: "0 auto", padding: "clamp(115px, 14vw, 155px) 16px 100px 16px", boxSizing: "border-box" }}>
        {/* Header */}
        <section style={{ marginBottom: "16px" }}>
          <span className="editorial-badge">
            <span className="expertise-pill-dot" />
            {contactPage.heroBadge}
          </span>

          <h1
            className="hero-stagger-1"
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.5rem, 6vw, 4.4rem)",
              fontWeight: 500,
              lineHeight: 1.15,
              color: "#F7F5EF",
              margin: "0 0 16px 0",
            }}
          >
            {contactPage.heroTitlePrefix} <br />
            <span className="journey-allura-text" style={{ marginLeft: 0 }}>
              {contactPage.heroScriptWord}
            </span>
          </h1>

          <p
            className="hero-stagger-2"
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1rem, 1.8vw, 1.18rem)",
              lineHeight: 1.65,
              color: "rgba(247, 245, 239, 0.82)",
              margin: 0,
              maxWidth: "700px",
              fontWeight: 300,
            }}
          >
            {contactPage.heroDescription}{" "}
            <strong style={{ color: "#5EEAD4" }}>{siteSettings.phoneDisplay}</strong>
          </p>
        </section>

        {/* Two-column layout */}
        <div className="contact-layout-grid">
          {/* Kerala Office Only */}
          <div
            className="office-info-col"
            style={{
              position: "relative",
              width: "100%",
              boxSizing: "border-box",
              background: "linear-gradient(135deg, rgba(16, 26, 42, 0.72) 0%, rgba(8, 13, 22, 0.92) 100%)",
              backdropFilter: "blur(26px)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 80px rgba(0, 0, 0, 0.55)",
              borderRadius: "24px",
              padding: "clamp(20px, 4vw, 40px)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div>
              <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "1.65rem", fontWeight: 500, color: "#F7F5EF", margin: "0 0 8px 0" }}>
                {siteSettings.officeTitle}
              </h2>
              <p style={{ fontSize: "0.76rem", fontWeight: 600, color: "#5EEAD4", textTransform: "uppercase", letterSpacing: "1.2px", margin: "0 0 20px 0" }}>
                {siteSettings.officeEntity}
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <MapPin size={16} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.92rem", lineHeight: 1.55, color: "rgba(247, 245, 239, 0.84)" }}>
                    {siteSettings.officeAddress}
                  </span>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <CallIcon size={16} style={{ color: "#F3D98B", flexShrink: 0 }} />
                  <a href={siteSettings.phoneHref} className="editorial-contact-link" style={{ fontSize: "0.92rem", fontWeight: 600 }}>
                    {siteSettings.phoneDisplay}
                  </a>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <WhatsAppIcon size={16} style={{ flexShrink: 0 }} />
                  <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className="editorial-contact-link" style={{ fontSize: "0.92rem" }}>
                    {siteSettings.phoneDisplay} (WhatsApp)
                  </a>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <Mail size={16} style={{ color: "#F3D98B", flexShrink: 0 }} />
                  <a href={`mailto:${siteSettings.email}`} className="editorial-contact-link" style={{ fontSize: "0.92rem" }}>
                    {siteSettings.email}
                  </a>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <Clock size={16} style={{ color: "#5EEAD4", flexShrink: 0 }} />
                  <span style={{ fontSize: "0.86rem", color: "rgba(247, 245, 239, 0.7)" }}>
                    {siteSettings.officeHours}
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: "20px",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                fontSize: "0.86rem",
                lineHeight: 1.65,
                color: "rgba(247, 245, 239, 0.68)",
              }}
            >
              {contactPage.officeCoverageNote}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", paddingTop: "4px" }}>
              <a
                href={siteSettings.phoneHref}
                className="uniway-btn-glass"
                style={{
                  flex: "1 1 140px",
                  justifyContent: "center",
                  padding: "11px 16px",
                  fontSize: "0.76rem",
                  gap: "9px",
                  borderColor: "rgba(230, 194, 109, 0.36)",
                  color: "#F3D98B",
                }}
              >
                <CallIcon size={15} />
                <span>Call Office</span>
              </a>
              <a
                href={`https://wa.me/${waDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="uniway-btn-glass"
                style={{
                  flex: "1 1 140px",
                  justifyContent: "center",
                  padding: "11px 16px",
                  fontSize: "0.76rem",
                  gap: "9px",
                  borderColor: "rgba(37, 211, 102, 0.42)",
                  color: "#5EEAD4",
                }}
              >
                <WhatsAppIcon size={16} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact Form (No Enquiry Type dropdown) */}
          <div
            className="contact-form-col"
            style={{
              position: "relative",
              width: "100%",
              boxSizing: "border-box",
              background: "linear-gradient(135deg, rgba(16, 26, 42, 0.72) 0%, rgba(8, 13, 22, 0.92) 100%)",
              backdropFilter: "blur(26px)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 24px 80px rgba(0, 0, 0, 0.55)",
              borderRadius: "24px",
              padding: "clamp(20px, 4vw, 40px)",
              overflow: "hidden",
            }}
          >
            {submitted ? (
              <div
                style={{
                  textAlign: "center",
                  padding: "60px 40px",
                  border: "1px solid rgba(94, 234, 212, 0.25)",
                  borderRadius: "14px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(20, 184, 166, 0.18)",
                    border: "1px solid rgba(94, 234, 212, 0.45)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CheckCircle2 size={26} style={{ color: "#5EEAD4" }} />
                </div>
                <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 500, color: "#F7F5EF", margin: 0 }}>
                  Enquiry Sent
                </h3>
                <p style={{ fontSize: "0.94rem", lineHeight: 1.6, color: "rgba(247, 245, 239, 0.74)", maxWidth: "420px", margin: 0 }}>
                  Thank you for contacting {siteSettings.brandName}. Our Kerala specialist will reply shortly, or you can reach us immediately at {siteSettings.phoneDisplay}.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="uniway-btn-glass"
                  style={{ padding: "10px 22px" }}
                >
                  <span>Send another enquiry</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "22px" }} noValidate>
                <input
                  type="text"
                  name="companyWebsite"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.companyWebsite}
                  onChange={(e) => setFormData((d) => ({ ...d, companyWebsite: e.target.value }))}
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                  aria-hidden="true"
                />
                {submitError && (
                  <div style={{ padding: "12px 14px", borderRadius: "12px", border: "1px solid rgba(243, 217, 139, 0.5)", background: "rgba(243, 217, 139, 0.1)", color: "#F3D98B", fontSize: "0.84rem" }}>
                    {submitError}
                  </div>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label htmlFor="c-name" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1.5px", color: "#5EEAD4", textTransform: "uppercase" }}>
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    className="premium-input-field"
                    placeholder="e.g. Arjun Nair"
                    value={formData.fullName}
                    onChange={(e) => setFormData((d) => ({ ...d, fullName: e.target.value }))}
                  />
                  {errors.fullName && <span style={{ color: "#F3D98B", fontSize: "0.75rem" }}>{errors.fullName}</span>}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label htmlFor="c-email" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1.5px", color: "#5EEAD4", textTransform: "uppercase" }}>
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    className="premium-input-field"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData((d) => ({ ...d, email: e.target.value }))}
                  />
                  {errors.email && <span style={{ color: "#F3D98B", fontSize: "0.75rem" }}>{errors.email}</span>}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label htmlFor="c-phone" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1.5px", color: "#5EEAD4", textTransform: "uppercase" }}>
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    className="premium-input-field"
                    placeholder="+91 97452 52952"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData((d) => ({ ...d, phoneNumber: e.target.value }))}
                  />
                  {errors.phoneNumber && <span style={{ color: "#F3D98B", fontSize: "0.75rem" }}>{errors.phoneNumber}</span>}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label htmlFor="c-msg" style={{ fontSize: "0.72rem", fontWeight: 600, letterSpacing: "1.5px", color: "#5EEAD4", textTransform: "uppercase" }}>
                    Destination &amp; Travel Plan *
                  </label>
                  <textarea
                    id="c-msg"
                    className="premium-input-field"
                    placeholder="Share your destination, preferred dates, number of days, and guest count."
                    style={{ minHeight: "130px", resize: "vertical" }}
                    value={formData.message}
                    onChange={(e) => setFormData((d) => ({ ...d, message: e.target.value }))}
                  />
                  {errors.message && <span style={{ color: "#F3D98B", fontSize: "0.75rem" }}>{errors.message}</span>}
                </div>

                <div style={{ alignSelf: "flex-start", marginTop: "8px" }}>
                  <button type="submit" disabled={submitting} className="uniway-btn">
                    {submitting ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>{contactPage.formSubmitLabel}</span>
                        <span className="uniway-btn-orb">
                          <ArrowRight size={15} />
                        </span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* FAQ Accordion */}
        <section style={{ maxWidth: "900px", margin: "120px auto 0 auto", position: "relative", zIndex: 5 }}>
          <div style={{ textAlign: "center", marginBottom: "56px" }}>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2.1rem, 5vw, 3rem)", fontWeight: 500, color: "#F7F5EF", margin: "0 0 12px 0" }}>
              {contactPage.faqsHeadline}
            </h2>
            <p style={{ fontSize: "1rem", color: "rgba(247, 245, 239, 0.65)", margin: 0 }}>
              {contactPage.faqsSubtitle}
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {contactPage.faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item-container ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      color: "#F7F5EF",
                      cursor: "pointer",
                      textAlign: "left",
                      padding: 0,
                    }}
                  >
                    <span
                      style={{
                        fontSize: "1.04rem",
                        fontWeight: 500,
                        color: isOpen ? "#5EEAD4" : "rgba(247, 245, 239, 0.9)",
                      }}
                    >
                      {item.q}
                    </span>
                    <span
                      style={{
                        display: "flex",
                        alignItems: "center",
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                      }}
                    >
                      <ChevronDown size={18} style={{ color: isOpen ? "#5EEAD4" : "rgba(247, 245, 239, 0.45)" }} />
                    </span>
                  </button>

                  <div className={`smooth-accordion ${isOpen ? "is-open" : ""}`} style={{ marginTop: isOpen ? "14px" : "0px" }}>
                    <div className="smooth-accordion-inner">
                      <p style={{ fontSize: "0.94rem", lineHeight: 1.65, color: "rgba(247, 245, 239, 0.78)", margin: 0 }}>
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

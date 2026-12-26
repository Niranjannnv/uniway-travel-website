"use client";

import React from "react";
import { ArrowRight, Car, Hotel, MapPin } from "lucide-react";
import { PackageItem } from "@/lib/site-schema";
import { WhatsAppIcon } from "@/components/BrandIcons";

export function PackageCard({
  pkg,
  whatsappNumber,
}: {
  pkg: PackageItem;
  whatsappNumber: string;
}) {
  const waText = encodeURIComponent(
    `Hello Uniway Travel, I would like a custom quote and dates for "${pkg.title}".`
  );
  const waDigits = whatsappNumber.replace(/\D/g, "");

  return (
    <div
      style={{
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        background: "linear-gradient(145deg, rgba(16, 26, 42, 0.78), rgba(8, 13, 22, 0.94))",
        backdropFilter: "blur(20px)",
        overflow: "hidden",
        boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 20px 50px rgba(0, 0, 0, 0.45)",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        width: "100%",
      }}
    >
      <div style={{ position: "relative", height: "215px", overflow: "hidden", flexShrink: 0 }}>
        <img
          src={pkg.image}
          alt={pkg.title}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(7, 11, 18, 0.92) 0%, rgba(7, 11, 18, 0.25) 55%, transparent 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "14px",
            left: "14px",
            right: "14px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              padding: "5px 12px",
              borderRadius: "100px",
              background: "rgba(7, 11, 18, 0.75)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.24)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.08em",
              color: "#5EEAD4",
              textTransform: "uppercase",
            }}
          >
            {pkg.duration}
          </span>
          <span
            style={{
              padding: "5px 12px",
              borderRadius: "100px",
              background: "rgba(255, 255, 255, 0.14)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255, 255, 255, 0.26)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            {pkg.badge}
          </span>
        </div>

        <div style={{ position: "absolute", bottom: "14px", left: "18px", right: "18px" }}>
          <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "#5EEAD4", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "4px" }}>
            {pkg.subtitle}
          </div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.45rem", color: "#FFFFFF", margin: 0, lineHeight: 1.2 }}>
            {pkg.title}
          </h3>
        </div>
      </div>

      <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px", flexGrow: 1 }}>
        <div
          style={{
            paddingBottom: "12px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: "0.76rem", fontFamily: "var(--font-mono)", color: "#F3D98B", letterSpacing: "0.06em", textTransform: "uppercase" }}>
            {pkg.rateNote}
          </span>
          <span style={{ fontSize: "0.72rem", color: "rgba(247, 245, 239, 0.65)" }}>
            Rates vary by season &amp; dates
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.84rem", color: "rgba(247, 245, 239, 0.8)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <MapPin size={15} style={{ color: "#5EEAD4", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.route}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Car size={15} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.transport}</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
            <Hotel size={15} style={{ color: "#F3D98B", marginTop: "3px", flexShrink: 0 }} />
            <span>{pkg.hotels.map((h) => `${h.name} (${h.city})`).join(" • ")}</span>
          </div>
        </div>

        <div style={{ marginTop: "auto", paddingTop: "10px", display: "flex", flexDirection: "column", gap: "10px" }}>
          <a
            href={`/packages/${pkg.id}/`}
            className="uniway-btn-glass"
            style={{ width: "100%", justifyContent: "space-between", padding: "9px 12px 9px 18px" }}
          >
            <span>View Sample Itinerary</span>
            <span className="uniway-btn-orb">
              <ArrowRight size={14} />
            </span>
          </a>

          <a
            href={`https://wa.me/${waDigits}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="uniway-btn"
            style={{ width: "100%", justifyContent: "space-between", padding: "9px 12px 9px 18px" }}
          >
            <span>Request Custom Quote</span>
            <span className="uniway-btn-orb">
              <WhatsAppIcon size={15} useCurrentColor />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import {
  DestinationItem,
  PackageHotel,
  PackageItem,
  PackageStage,
  SiteCmsData,
} from "@/lib/site-schema";
import {
  AdminCard,
  Field,
  ImagePickerField,
  StringListEditor,
  ToggleSwitch,
  adminInputStyle,
} from "@/components/admin/AdminUiPrimitives";

export function DestinationsEditor({
  cms,
  onChange,
  mediaList,
  onMediaUploaded,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
  mediaList: string[];
  onMediaUploaded: (url: string) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const items = cms.travinno_destinations;
  const active = items[selectedIdx] || items[0];

  const updateAt = (idx: number, patch: Partial<DestinationItem>) => {
    const next = items.map((d, i) => (i === idx ? { ...d, ...patch } : d));
    onChange({ ...cms, travinno_destinations: next });
  };

  const addDestination = () => {
    const slug = `destination-${Date.now().toString(36)}`;
    const newItem: DestinationItem = {
      id: slug,
      name: "New Destination",
      region: "Asia",
      tagline: "Curated Custom Holidays & Flexible Tours",
      headline: "Discover Extraordinary Local Escapes.",
      image: "/images/destinations/maldives.jpg",
      bestTime: "Year-Round",
      idealDuration: "Flexible Days & Dates",
      rateNote: "Live Quote on Request",
      description: "Tailor-made holidays designed around your preferred dates and duration.",
      highlights: ["Handpicked Resort Stays", "Private Transfers"],
      inclusions: ["Customised Days & Sightseeing", "24/7 WhatsApp Support"],
      tags: ["Custom Holidays", "Flexible Dates", "Private Transfers"],
      showOnHome: true,
      published: true,
      services: { tours: true, hotels: true, transfers: true, corporate: true },
    };
    const next = [...items, newItem];
    onChange({ ...cms, travinno_destinations: next });
    setSelectedIdx(next.length - 1);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(idx, 1);
    copy.splice(target, 0, removed);
    onChange({ ...cms, travinno_destinations: copy });
    setSelectedIdx(target);
  };

  const deleteItem = (idx: number) => {
    if (items.length <= 1) return;
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...cms, travinno_destinations: next });
    setSelectedIdx(Math.max(0, idx - 1));
  };

  return (
    <AdminCard
      title={`Destinations (${items.length})`}
      subtitle="Controls both the Home slide-over cards and /destinations/ cards & menu links"
      action={
        <button
          type="button"
          onClick={addDestination}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #F3D98B, #D4A94B)",
            color: "#070B12",
            fontWeight: 700,
            border: "none",
            fontSize: "0.78rem",
          }}
        >
          <Plus size={14} /> Add Destination
        </button>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(220px, 280px) 1fr", gap: "18px", alignItems: "start" }} className="admin-split-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {items.map((d, idx) => (
            <div
              key={`${d.id}-${idx}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 10px",
                borderRadius: "10px",
                background: idx === selectedIdx ? "rgba(94, 234, 212, 0.14)" : "rgba(255,255,255,0.03)",
                border: idx === selectedIdx ? "1px solid rgba(94, 234, 212, 0.55)" : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                style={{ flex: 1, textAlign: "left", background: "none", border: "none", color: "#F7F5EF", fontSize: "0.84rem", fontWeight: 500 }}
              >
                <div>{d.name}</div>
                <div style={{ fontSize: "0.68rem", color: d.published === false ? "#FCA5A5" : "rgba(247,245,239,0.55)" }}>
                  {d.published === false ? "Hidden" : "Published"} {d.showOnHome !== false ? "• Home" : ""}
                </div>
              </button>
              <button type="button" onClick={() => moveItem(idx, -1)} aria-label="Move up" style={{ background: "none", border: "none", color: "rgba(247,245,239,0.6)", padding: "3px" }}>
                <ArrowUp size={13} />
              </button>
              <button type="button" onClick={() => moveItem(idx, 1)} aria-label="Move down" style={{ background: "none", border: "none", color: "rgba(247,245,239,0.6)", padding: "3px" }}>
                <ArrowDown size={13} />
              </button>
            </div>
          ))}
        </div>

        {active && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "16px", borderRadius: "14px", backgroundColor: "rgba(7,11,18,0.62)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <strong style={{ fontSize: "1.05rem", color: "#F3D98B" }}>Editing: {active.name}</strong>
              <button
                type="button"
                onClick={() => deleteItem(selectedIdx)}
                disabled={items.length <= 1}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  background: "rgba(239, 68, 68, 0.14)",
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  color: "#FCA5A5",
                  fontSize: "0.75rem",
                }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
              <Field label="Destination ID / Slug">
                <input type="text" value={active.id} onChange={(e) => updateAt(selectedIdx, { id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} style={adminInputStyle} />
              </Field>
              <Field label="Display Name">
                <input type="text" value={active.name} onChange={(e) => updateAt(selectedIdx, { name: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Region">
                <input type="text" value={active.region} onChange={(e) => updateAt(selectedIdx, { region: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Best Time">
                <input type="text" value={active.bestTime} onChange={(e) => updateAt(selectedIdx, { bestTime: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Duration Label">
                <input type="text" value={active.idealDuration} onChange={(e) => updateAt(selectedIdx, { idealDuration: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Rate Policy Badge">
                <input type="text" value={active.rateNote} onChange={(e) => updateAt(selectedIdx, { rateNote: e.target.value })} style={adminInputStyle} />
              </Field>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
              <ToggleSwitch
                label="Published on Website & Nav"
                checked={active.published !== false}
                onChange={(val) => updateAt(selectedIdx, { published: val })}
              />
              <ToggleSwitch
                label="Show in Home Slide-Over Cards"
                checked={active.showOnHome !== false}
                onChange={(val) => updateAt(selectedIdx, { showOnHome: val })}
              />
            </div>

            <Field label="Home Card Headline">
              <input type="text" value={active.headline || ""} onChange={(e) => updateAt(selectedIdx, { headline: e.target.value })} style={adminInputStyle} />
            </Field>
            <Field label="Destination Tagline">
              <input type="text" value={active.tagline} onChange={(e) => updateAt(selectedIdx, { tagline: e.target.value })} style={adminInputStyle} />
            </Field>
            <Field label="Full Description">
              <textarea value={active.description} onChange={(e) => updateAt(selectedIdx, { description: e.target.value })} style={{ ...adminInputStyle, minHeight: "95px" }} />
            </Field>

            <ImagePickerField
              label="Cover Photograph"
              value={active.image}
              onChange={(url) => updateAt(selectedIdx, { image: url })}
              mediaList={mediaList}
              onMediaUploaded={onMediaUploaded}
            />

            <StringListEditor
              label="Home Card Tags"
              items={active.tags || []}
              onChange={(next) => updateAt(selectedIdx, { tags: next })}
              placeholder="e.g. Private Transfers"
            />
            <StringListEditor
              label="Signature Highlights"
              items={active.highlights}
              onChange={(next) => updateAt(selectedIdx, { highlights: next })}
              placeholder="Add sightseeing highlight"
            />
            <StringListEditor
              label="Inclusions"
              items={active.inclusions}
              onChange={(next) => updateAt(selectedIdx, { inclusions: next })}
              placeholder="Add package inclusion"
            />
          </div>
        )}
      </div>
    </AdminCard>
  );
}

export function PackagesEditor({
  cms,
  onChange,
  mediaList,
  onMediaUploaded,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
  mediaList: string[];
  onMediaUploaded: (url: string) => void;
}) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const packages = cms.travinno_packages;
  const active = packages[selectedIdx] || packages[0];

  const updateAt = (idx: number, patch: Partial<PackageItem>) => {
    const next = packages.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChange({ ...cms, travinno_packages: next });
  };

  const addPackage = () => {
    const slug = `custom-package-${Date.now().toString(36)}`;
    const newPkg: PackageItem = {
      id: slug,
      destinationId: cms.travinno_destinations[0]?.id || "thailand",
      title: "New Custom Tour Package",
      subtitle: "Private & Group Customisable Circuit",
      badge: "Custom Dates & Group Size",
      duration: "Flexible Duration & Travel Dates",
      rateNote: "Live Seasonal Quote on Request",
      route: "Arrival Hub • Main Sightseeing • Departure Hub",
      transport: "Private AC Vehicle / Coach (As Needed)",
      image: "/images/destinations/thailand.webp",
      published: true,
      hotels: [{ name: "Selected Partner Resort", stars: "4 Star", city: "Main City", room: "Deluxe Room" }],
      itinerary: [{ day: "STAGE 01", title: "Arrival & City Welcome", route: "Airport → Hotel", details: "Warm welcome transfer and evening leisure." }],
      inclusions: ["100% Customisable Hotels, Travel Dates & Number of Days"],
    };
    const next = [...packages, newPkg];
    onChange({ ...cms, travinno_packages: next });
    setSelectedIdx(next.length - 1);
  };

  const deletePackage = (idx: number) => {
    if (packages.length <= 1) return;
    const next = packages.filter((_, i) => i !== idx);
    onChange({ ...cms, travinno_packages: next });
    setSelectedIdx(Math.max(0, idx - 1));
  };

  const updateStage = (sIdx: number, patch: Partial<PackageStage>) => {
    if (!active) return;
    const nextStages = active.itinerary.map((st, i) => (i === sIdx ? { ...st, ...patch } : st));
    updateAt(selectedIdx, { itinerary: nextStages });
  };

  const updateHotel = (hIdx: number, patch: Partial<PackageHotel>) => {
    if (!active) return;
    const nextHotels = active.hotels.map((h, i) => (i === hIdx ? { ...h, ...patch } : h));
    updateAt(selectedIdx, { hotels: nextHotels });
  };

  return (
    <AdminCard
      title={`Tour Packages & Itineraries (${packages.length})`}
      subtitle="Published packages immediately get live dedicated pages at /packages/[slug]/"
      action={
        <button
          type="button"
          onClick={addPackage}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            borderRadius: "10px",
            background: "linear-gradient(135deg, #F3D98B, #D4A94B)",
            color: "#070B12",
            fontWeight: 700,
            border: "none",
            fontSize: "0.78rem",
          }}
        >
          <Plus size={14} /> Add Package
        </button>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "minmax(220px, 280px) 1fr", gap: "18px", alignItems: "start" }} className="admin-split-grid">
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {packages.map((p, idx) => (
            <button
              key={`${p.id}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                textAlign: "left",
                padding: "9px 11px",
                borderRadius: "10px",
                background: idx === selectedIdx ? "rgba(94, 234, 212, 0.14)" : "rgba(255,255,255,0.03)",
                border: idx === selectedIdx ? "1px solid rgba(94, 234, 212, 0.55)" : "1px solid rgba(255,255,255,0.08)",
                color: "#F7F5EF",
                fontSize: "0.84rem",
              }}
            >
              <div style={{ fontWeight: 500 }}>{p.title}</div>
              <div style={{ fontSize: "0.68rem", color: p.published === false ? "#FCA5A5" : "#5EEAD4" }}>
                /packages/{p.id}/ • {p.published === false ? "Hidden" : "Live"}
              </div>
            </button>
          ))}
        </div>

        {active && (
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", padding: "16px", borderRadius: "14px", backgroundColor: "rgba(7,11,18,0.62)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <strong style={{ fontSize: "1.05rem", color: "#F3D98B" }}>Editing: {active.title}</strong>
              <button
                type="button"
                onClick={() => deletePackage(selectedIdx)}
                disabled={packages.length <= 1}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "6px 12px",
                  borderRadius: "8px",
                  background: "rgba(239, 68, 68, 0.14)",
                  border: "1px solid rgba(239, 68, 68, 0.35)",
                  color: "#FCA5A5",
                  fontSize: "0.75rem",
                }}
              >
                <Trash2 size={13} /> Delete
              </button>
            </div>

            <ToggleSwitch
              label="Published & Live"
              description="Uncheck to hide package from /destinations/ and return 404 on /packages/[id]"
              checked={active.published !== false}
              onChange={(val) => updateAt(selectedIdx, { published: val })}
            />

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "12px" }}>
              <Field label="Package URL Slug">
                <input type="text" value={active.id} onChange={(e) => updateAt(selectedIdx, { id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-") })} style={adminInputStyle} />
              </Field>
              <Field label="Linked Destination">
                <select
                  value={active.destinationId}
                  onChange={(e) => updateAt(selectedIdx, { destinationId: e.target.value })}
                  style={adminInputStyle}
                >
                  {cms.travinno_destinations.map((d) => (
                    <option key={d.id} value={d.id} style={{ background: "#0B121F" }}>
                      {d.name} ({d.id})
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Package Title">
                <input type="text" value={active.title} onChange={(e) => updateAt(selectedIdx, { title: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Subtitle">
                <input type="text" value={active.subtitle} onChange={(e) => updateAt(selectedIdx, { subtitle: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Badge Label">
                <input type="text" value={active.badge} onChange={(e) => updateAt(selectedIdx, { badge: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Duration Note">
                <input type="text" value={active.duration} onChange={(e) => updateAt(selectedIdx, { duration: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Rate Policy Text">
                <input type="text" value={active.rateNote} onChange={(e) => updateAt(selectedIdx, { rateNote: e.target.value })} style={adminInputStyle} />
              </Field>
              <Field label="Transport Summary">
                <input type="text" value={active.transport} onChange={(e) => updateAt(selectedIdx, { transport: e.target.value })} style={adminInputStyle} />
              </Field>
            </div>

            <Field label="Route Covered">
              <input type="text" value={active.route} onChange={(e) => updateAt(selectedIdx, { route: e.target.value })} style={adminInputStyle} />
            </Field>

            <ImagePickerField
              label="Package Cover Image"
              value={active.image}
              onChange={(url) => updateAt(selectedIdx, { image: url })}
              mediaList={mediaList}
              onMediaUploaded={onMediaUploaded}
            />

            {/* Hotels */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#F3D98B" }}>
                  Curated Stays ({active.hotels.length})
                </span>
                <button
                  type="button"
                  onClick={() => updateAt(selectedIdx, { hotels: [...active.hotels, { name: "Resort / Hotel", stars: "4 Star", city: "", room: "Deluxe" }] })}
                  style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "0.72rem", padding: "4px 10px", borderRadius: "8px", border: "1px solid rgba(243,217,139,0.4)", background: "rgba(243,217,139,0.1)", color: "#F3D98B" }}
                >
                  <Plus size={12} /> Add Hotel
                </button>
              </div>
              {active.hotels.map((h, hIdx) => (
                <div key={hIdx} style={{ display: "grid", gridTemplateColumns: "1.4fr 0.8fr 1fr 1fr auto", gap: "8px", alignItems: "center" }} className="admin-hotel-row">
                  <input type="text" placeholder="Hotel Name" value={h.name} onChange={(e) => updateHotel(hIdx, { name: e.target.value })} style={adminInputStyle} />
                  <input type="text" placeholder="Stars" value={h.stars} onChange={(e) => updateHotel(hIdx, { stars: e.target.value })} style={adminInputStyle} />
                  <input type="text" placeholder="City" value={h.city} onChange={(e) => updateHotel(hIdx, { city: e.target.value })} style={adminInputStyle} />
                  <input type="text" placeholder="Room Type" value={h.room} onChange={(e) => updateHotel(hIdx, { room: e.target.value })} style={adminInputStyle} />
                  <button
                    type="button"
                    onClick={() => updateAt(selectedIdx, { hotels: active.hotels.filter((_, i) => i !== hIdx) })}
                    style={{ padding: "8px", borderRadius: "8px", background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)", color: "#FCA5A5" }}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>

            {/* Itinerary Stages */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
                  Itinerary Stages ({active.itinerary.length})
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateAt(selectedIdx, {
                      itinerary: [
                        ...active.itinerary,
                        { day: `STAGE 0${active.itinerary.length + 1}`, title: "New Stage", route: "", details: "" },
                      ],
                    })
                  }
                  style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "0.72rem", padding: "4px 10px", borderRadius: "8px", border: "1px solid rgba(94,234,212,0.4)", background: "rgba(94,234,212,0.1)", color: "#5EEAD4" }}
                >
                  <Plus size={12} /> Add Stage
                </button>
              </div>
              {active.itinerary.map((st, sIdx) => (
                <div key={sIdx} style={{ padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 1fr auto", gap: "8px", alignItems: "center" }} className="admin-stage-row">
                    <input type="text" placeholder="STAGE 01" value={st.day} onChange={(e) => updateStage(sIdx, { day: e.target.value })} style={adminInputStyle} />
                    <input type="text" placeholder="Stage Title" value={st.title} onChange={(e) => updateStage(sIdx, { title: e.target.value })} style={adminInputStyle} />
                    <input type="text" placeholder="Route" value={st.route} onChange={(e) => updateStage(sIdx, { route: e.target.value })} style={adminInputStyle} />
                    <button
                      type="button"
                      onClick={() => updateAt(selectedIdx, { itinerary: active.itinerary.filter((_, i) => i !== sIdx) })}
                      style={{ padding: "8px", borderRadius: "8px", background: "rgba(239,68,68,0.12)", border: "1px solid rgba(239,68,68,0.3)", color: "#FCA5A5" }}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <textarea
                    placeholder="Detailed activities & transfers..."
                    value={st.details}
                    onChange={(e) => updateStage(sIdx, { details: e.target.value })}
                    style={{ ...adminInputStyle, minHeight: "70px" }}
                  />
                </div>
              ))}
            </div>

            <StringListEditor
              label="Stay & Customisation Highlights"
              items={active.inclusions}
              onChange={(next) => updateAt(selectedIdx, { inclusions: next })}
              placeholder="Add inclusion bullet"
            />
          </div>
        )}
      </div>
    </AdminCard>
  );
}

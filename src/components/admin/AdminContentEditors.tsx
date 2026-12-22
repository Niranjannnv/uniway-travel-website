"use client";

import React, { useRef, useState } from "react";
import { Download, KeyRound, Plus, ShieldCheck, Trash2, Upload } from "lucide-react";
import {
  AboutChapter,
  CardCopy,
  FaqItem,
  JourneyMilestone,
  SeoEntry,
  SiteCmsData,
  TestimonialItem,
} from "@/lib/site-schema";
import {
  AdminCard,
  Field,
  ImagePickerField,
  StringListEditor,
  ToggleSwitch,
  adminInputStyle,
} from "@/components/admin/AdminUiPrimitives";

export function SiteSettingsEditor({
  cms,
  onChange,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const s = cms.siteSettings;
  const patch = (next: Partial<typeof s>) => onChange({ ...cms, siteSettings: { ...s, ...next } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <AdminCard title="Feature Controls & Live Switches" subtitle="Control global behavior instantaneously">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "12px" }}>
          <ToggleSwitch
            label="Maintenance Mode"
            description="Shows maintenance screen to visitors (Admin Console stays open)"
            checked={s.maintenanceMode}
            onChange={(val) => patch({ maintenanceMode: val })}
          />
          <ToggleSwitch
            label="Announcement Bar"
            description="Show promotional banner at top of site"
            checked={s.announcementBar.enabled}
            onChange={(val) => patch({ announcementBar: { ...s.announcementBar, enabled: val } })}
          />
          <ToggleSwitch
            label="Initial Brand Loader"
            description="Show quick loading screen on first browser session visit"
            checked={s.showLoader}
            onChange={(val) => patch({ showLoader: val })}
          />
          <ToggleSwitch
            label="Spinning Route Globe (Desktop)"
            description="Display interactive scroll-spinning globe in Our Story"
            checked={s.showGlobe}
            onChange={(val) => patch({ showGlobe: val })}
          />
        </div>

        {s.maintenanceMode && (
          <Field label="Maintenance Message Shown to Visitors">
            <textarea
              value={s.maintenanceMessage}
              onChange={(e) => patch({ maintenanceMessage: e.target.value })}
              style={{ ...adminInputStyle, minHeight: "70px" }}
            />
          </Field>
        )}

        {s.announcementBar.enabled && (
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "10px" }} className="admin-3col-row">
            <Field label="Announcement Text">
              <input
                type="text"
                value={s.announcementBar.text}
                onChange={(e) => patch({ announcementBar: { ...s.announcementBar, text: e.target.value } })}
                style={adminInputStyle}
              />
            </Field>
            <Field label="Link Label">
              <input
                type="text"
                value={s.announcementBar.linkLabel}
                onChange={(e) => patch({ announcementBar: { ...s.announcementBar, linkLabel: e.target.value } })}
                style={adminInputStyle}
              />
            </Field>
            <Field label="Link URL">
              <input
                type="text"
                value={s.announcementBar.linkHref}
                onChange={(e) => patch({ announcementBar: { ...s.announcementBar, linkHref: e.target.value } })}
                style={adminInputStyle}
              />
            </Field>
          </div>
        )}
      </AdminCard>

      <AdminCard title="Brand, Contact & Kerala Head Office" subtitle="Propagates to Navbar, Footer, Contact, Stories, and Package pages">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          <Field label="Brand Name">
            <input type="text" value={s.brandName} onChange={(e) => patch({ brandName: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Loader Tagline">
            <input type="text" value={s.brandTagline} onChange={(e) => patch({ brandTagline: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Phone Display">
            <input
              type="text"
              value={s.phoneDisplay}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^\d+]/g, "");
                patch({ phoneDisplay: e.target.value, phoneHref: `tel:${digits}` });
              }}
              style={adminInputStyle}
            />
          </Field>
          <Field label="WhatsApp Number (digits only, e.g. 919745252952)">
            <input type="text" value={s.whatsappNumber} onChange={(e) => patch({ whatsappNumber: e.target.value.replace(/\D/g, "") })} style={adminInputStyle} />
          </Field>
          <Field label="Contact Email">
            <input type="email" value={s.email} onChange={(e) => patch({ email: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Office Title">
            <input type="text" value={s.officeTitle} onChange={(e) => patch({ officeTitle: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Office Subtitle / Entity">
            <input type="text" value={s.officeEntity} onChange={(e) => patch({ officeEntity: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Office Address">
            <input type="text" value={s.officeAddress} onChange={(e) => patch({ officeAddress: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Office Hours">
            <input type="text" value={s.officeHours} onChange={(e) => patch({ officeHours: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Copyright Text">
            <input type="text" value={s.copyrightText} onChange={(e) => patch({ copyrightText: e.target.value })} style={adminInputStyle} />
          </Field>
        </div>

        <Field label="Footer Brand Summary">
          <textarea value={s.footerDescription} onChange={(e) => patch({ footerDescription: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>
        <Field label="Footer Office Coverage Note">
          <textarea value={s.officeRegionNote} onChange={(e) => patch({ officeRegionNote: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
            Social Media Links
          </span>
          {s.socialLinks.map((soc, idx) => (
            <div key={soc.id} style={{ display: "grid", gridTemplateColumns: "110px 1fr auto", gap: "10px", alignItems: "center" }}>
              <span style={{ fontSize: "0.82rem", color: "#F3D98B", textTransform: "capitalize" }}>{soc.id}</span>
              <input
                type="url"
                value={soc.href}
                onChange={(e) => {
                  const next = s.socialLinks.map((item, i) => (i === idx ? { ...item, href: e.target.value } : item));
                  patch({ socialLinks: next });
                }}
                style={adminInputStyle}
              />
              <button
                type="button"
                onClick={() => {
                  const next = s.socialLinks.map((item, i) => (i === idx ? { ...item, enabled: !item.enabled } : item));
                  patch({ socialLinks: next });
                }}
                style={{
                  padding: "7px 12px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255,255,255,0.2)",
                  background: soc.enabled ? "rgba(20,184,166,0.2)" : "rgba(255,255,255,0.05)",
                  color: soc.enabled ? "#5EEAD4" : "rgba(247,245,239,0.5)",
                  fontSize: "0.75rem",
                }}
              >
                {soc.enabled ? "Shown" : "Hidden"}
              </button>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function HomePageEditor({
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
  const h = cms.homePage;
  const patchHome = (next: Partial<typeof h>) => onChange({ ...cms, homePage: { ...h, ...next } });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <AdminCard title="Hero Banner">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
          <Field label="Main Headline">
            <input type="text" value={h.hero.headline} onChange={(e) => patchHome({ hero: { ...h.hero, headline: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Subhead Pill">
            <input type="text" value={h.hero.badge} onChange={(e) => patchHome({ hero: { ...h.hero, badge: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Primary CTA Label">
            <input type="text" value={h.hero.primaryCtaLabel} onChange={(e) => patchHome({ hero: { ...h.hero, primaryCtaLabel: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Primary CTA Link">
            <input type="text" value={h.hero.primaryCtaHref} onChange={(e) => patchHome({ hero: { ...h.hero, primaryCtaHref: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Secondary CTA Label">
            <input type="text" value={h.hero.secondaryCtaLabel} onChange={(e) => patchHome({ hero: { ...h.hero, secondaryCtaLabel: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Secondary CTA Link">
            <input type="text" value={h.hero.secondaryCtaHref} onChange={(e) => patchHome({ hero: { ...h.hero, secondaryCtaHref: e.target.value } })} style={adminInputStyle} />
          </Field>
        </div>
        <ImagePickerField
          label="Hero Fallback Poster Image"
          value={h.hero.fallbackPoster}
          onChange={(url) => patchHome({ hero: { ...h.hero, fallbackPoster: url } })}
          mediaList={mediaList}
          onMediaUploaded={onMediaUploaded}
        />
      </AdminCard>

      <AdminCard title="Our Story & Counters">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "12px" }}>
          <Field label="Section Badge">
            <input type="text" value={h.story.badge} onChange={(e) => patchHome({ story: { ...h.story, badge: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Title Prefix">
            <input type="text" value={h.story.titlePrefix} onChange={(e) => patchHome({ story: { ...h.story, titlePrefix: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Script Accent Word">
            <input type="text" value={h.story.titleScript} onChange={(e) => patchHome({ story: { ...h.story, titleScript: e.target.value } })} style={adminInputStyle} />
          </Field>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
          {h.story.stats.map((st, idx) => (
            <div key={idx} style={{ padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", display: "grid", gridTemplateColumns: "1fr 70px", gap: "6px" }}>
              <input
                type="number"
                value={st.target}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) => (i === idx ? { ...x, target: Number(e.target.value) || 0 } : x));
                  patchHome({ story: { ...h.story, stats: next } });
                }}
                style={adminInputStyle}
              />
              <input
                type="text"
                placeholder="Suffix"
                value={st.suffix}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) => (i === idx ? { ...x, suffix: e.target.value } : x));
                  patchHome({ story: { ...h.story, stats: next } });
                }}
                style={adminInputStyle}
              />
              <input
                type="text"
                value={st.line1}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) => (i === idx ? { ...x, line1: e.target.value } : x));
                  patchHome({ story: { ...h.story, stats: next } });
                }}
                style={adminInputStyle}
              />
              <input
                type="text"
                value={st.line2}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) => (i === idx ? { ...x, line2: e.target.value } : x));
                  patchHome({ story: { ...h.story, stats: next } });
                }}
                style={adminInputStyle}
              />
            </div>
          ))}
        </div>

        <StringListEditor
          label="Story Paragraphs"
          items={h.story.paragraphs}
          onChange={(paragraphs) => patchHome({ story: { ...h.story, paragraphs } })}
        />
      </AdminCard>

      <AdminCard title="Destinations Section Header">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          <Field label="Badge">
            <input type="text" value={h.destinationsHeader.badge} onChange={(e) => patchHome({ destinationsHeader: { ...h.destinationsHeader, badge: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Title Prefix">
            <input type="text" value={h.destinationsHeader.titlePrefix} onChange={(e) => patchHome({ destinationsHeader: { ...h.destinationsHeader, titlePrefix: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Script Word">
            <input type="text" value={h.destinationsHeader.titleScript} onChange={(e) => patchHome({ destinationsHeader: { ...h.destinationsHeader, titleScript: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="Button Label">
            <input type="text" value={h.destinationsHeader.ctaLabel} onChange={(e) => patchHome({ destinationsHeader: { ...h.destinationsHeader, ctaLabel: e.target.value } })} style={adminInputStyle} />
          </Field>
        </div>
        <Field label="Subtitle">
          <textarea value={h.destinationsHeader.subtitle} onChange={(e) => patchHome({ destinationsHeader: { ...h.destinationsHeader, subtitle: e.target.value } })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>
      </AdminCard>

      <AdminCard title="Expertise Cards & Journey Milestones">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "10px" }}>
          {h.expertise.cards.map((c: CardCopy, idx: number) => (
            <div key={idx} style={{ padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <input
                type="text"
                value={c.code}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) => (i === idx ? { ...x, code: e.target.value } : x));
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
                style={{ ...adminInputStyle, fontSize: "0.74rem", color: "#F3D98B" }}
              />
              <input
                type="text"
                value={c.title}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x));
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
                style={adminInputStyle}
              />
              <textarea
                value={c.desc}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x));
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
                style={{ ...adminInputStyle, minHeight: "62px", fontSize: "0.8rem" }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "10px", marginTop: "8px" }}>
          {h.journey.milestones.map((m: JourneyMilestone, idx: number) => (
            <div key={idx} style={{ padding: "12px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  value={m.code}
                  onChange={(e) => {
                    const milestones = h.journey.milestones.map((x, i) => (i === idx ? { ...x, code: e.target.value } : x));
                    patchHome({ journey: { ...h.journey, milestones } });
                  }}
                  style={adminInputStyle}
                />
                <input
                  type="text"
                  value={m.year}
                  onChange={(e) => {
                    const milestones = h.journey.milestones.map((x, i) => (i === idx ? { ...x, year: e.target.value } : x));
                    patchHome({ journey: { ...h.journey, milestones } });
                  }}
                  style={{ ...adminInputStyle, width: "105px" }}
                />
              </div>
              <input
                type="text"
                value={m.title}
                onChange={(e) => {
                  const milestones = h.journey.milestones.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x));
                  patchHome({ journey: { ...h.journey, milestones } });
                }}
                style={adminInputStyle}
              />
              <textarea
                value={m.desc}
                onChange={(e) => {
                  const milestones = h.journey.milestones.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x));
                  patchHome({ journey: { ...h.journey, milestones } });
                }}
                style={{ ...adminInputStyle, minHeight: "60px", fontSize: "0.8rem" }}
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Why Uniway & Contact CTA">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "10px" }}>
          {h.whySection.cards.map((c, idx) => (
            <div key={idx} style={{ padding: "10px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "6px" }}>
              <input
                type="text"
                value={c.title}
                onChange={(e) => {
                  const cards = h.whySection.cards.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x));
                  patchHome({ whySection: { ...h.whySection, cards } });
                }}
                style={adminInputStyle}
              />
              <textarea
                value={c.desc}
                onChange={(e) => {
                  const cards = h.whySection.cards.map((x, i) => (i === idx ? { ...x, desc: e.target.value } : x));
                  patchHome({ whySection: { ...h.whySection, cards } });
                }}
                style={{ ...adminInputStyle, minHeight: "60px", fontSize: "0.8rem" }}
              />
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px", marginTop: "8px" }}>
          <Field label="CTA Badge">
            <input type="text" value={h.contactCta.badge} onChange={(e) => patchHome({ contactCta: { ...h.contactCta, badge: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="CTA Heading">
            <input type="text" value={h.contactCta.titlePrefix} onChange={(e) => patchHome({ contactCta: { ...h.contactCta, titlePrefix: e.target.value } })} style={adminInputStyle} />
          </Field>
          <Field label="CTA Script">
            <input type="text" value={h.contactCta.titleScript} onChange={(e) => patchHome({ contactCta: { ...h.contactCta, titleScript: e.target.value } })} style={adminInputStyle} />
          </Field>
        </div>
        <Field label="CTA Description">
          <input type="text" value={h.contactCta.description} onChange={(e) => patchHome({ contactCta: { ...h.contactCta, description: e.target.value } })} style={adminInputStyle} />
        </Field>
      </AdminCard>
    </div>
  );
}

export function AboutContactEditor({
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
  const a = cms.aboutPage;
  const c = cms.contactPage;
  const patchAbout = (next: Partial<typeof a>) => onChange({ ...cms, aboutPage: { ...a, ...next } });
  const patchContact = (next: Partial<typeof c>) => onChange({ ...cms, contactPage: { ...c, ...next } });

  const updateChapter = (idx: number, patch: Partial<AboutChapter>) => {
    const chapters = a.chapters.map((ch, i) => (i === idx ? { ...ch, ...patch } : ch));
    patchAbout({ chapters });
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <AdminCard title="About Page & Purpose / Mission / Vision">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          <Field label="Hero Badge">
            <input type="text" value={a.heroBadge} onChange={(e) => patchAbout({ heroBadge: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Hero Title">
            <input type="text" value={a.heroTitlePrefix} onChange={(e) => patchAbout({ heroTitlePrefix: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Hero Script Word">
            <input type="text" value={a.heroScriptWord} onChange={(e) => patchAbout({ heroScriptWord: e.target.value })} style={adminInputStyle} />
          </Field>
        </div>
        <Field label="Hero Intro">
          <textarea value={a.heroDescription} onChange={(e) => patchAbout({ heroDescription: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>
        <ImagePickerField label="About Hero Photo" value={a.heroImage} onChange={(heroImage) => patchAbout({ heroImage })} mediaList={mediaList} onMediaUploaded={onMediaUploaded} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
          <Field label="Mission Title">
            <input type="text" value={a.missionTitle} onChange={(e) => patchAbout({ missionTitle: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Vision Title">
            <input type="text" value={a.visionTitle} onChange={(e) => patchAbout({ visionTitle: e.target.value })} style={adminInputStyle} />
          </Field>
        </div>
        <Field label="Mission Statement">
          <textarea value={a.missionText} onChange={(e) => patchAbout({ missionText: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>
        <Field label="Vision Statement">
          <textarea value={a.visionText} onChange={(e) => patchAbout({ visionText: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>
      </AdminCard>

      <AdminCard title={`History Passport Book Chapters (${a.chapters.length})`}>
        {a.chapters.map((ch, idx) => (
          <div key={idx} style={{ padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(7,11,18,0.5)", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "90px 1fr 1fr 1fr", gap: "8px" }} className="admin-hotel-row">
              <input type="text" value={ch.year} onChange={(e) => updateChapter(idx, { year: e.target.value })} style={adminInputStyle} />
              <input type="text" value={ch.city} onChange={(e) => updateChapter(idx, { city: e.target.value })} style={adminInputStyle} />
              <input type="text" value={ch.title} onChange={(e) => updateChapter(idx, { title: e.target.value })} style={adminInputStyle} />
              <input type="text" value={ch.action} onChange={(e) => updateChapter(idx, { action: e.target.value })} style={adminInputStyle} />
            </div>
            <textarea value={ch.story} onChange={(e) => updateChapter(idx, { story: e.target.value })} style={{ ...adminInputStyle, minHeight: "60px" }} />
            <ImagePickerField
              label={`Chapter ${idx + 1} Photo`}
              value={ch.photo}
              onChange={(photo) => updateChapter(idx, { photo })}
              mediaList={mediaList}
              onMediaUploaded={onMediaUploaded}
            />
          </div>
        ))}
      </AdminCard>

      <AdminCard
        title={`Contact Page & FAQs (${c.faqs.length})`}
        action={
          <button
            type="button"
            onClick={() => patchContact({ faqs: [...c.faqs, { q: "New FAQ Question?", a: "Answer details..." }] })}
            style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "7px 12px", borderRadius: "8px", background: "rgba(243,217,139,0.14)", border: "1px solid rgba(243,217,139,0.4)", color: "#F3D98B", fontSize: "0.76rem" }}
          >
            <Plus size={13} /> Add FAQ
          </button>
        }
      >
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "12px" }}>
          <Field label="Hero Headline">
            <input type="text" value={c.heroTitlePrefix} onChange={(e) => patchContact({ heroTitlePrefix: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Script Accent">
            <input type="text" value={c.heroScriptWord} onChange={(e) => patchContact({ heroScriptWord: e.target.value })} style={adminInputStyle} />
          </Field>
          <Field label="Submit Button Label">
            <input type="text" value={c.formSubmitLabel} onChange={(e) => patchContact({ formSubmitLabel: e.target.value })} style={adminInputStyle} />
          </Field>
        </div>
        <Field label="Contact Hero Subtext">
          <input type="text" value={c.heroDescription} onChange={(e) => patchContact({ heroDescription: e.target.value })} style={adminInputStyle} />
        </Field>
        <Field label="Office Coverage Note">
          <textarea value={c.officeCoverageNote} onChange={(e) => patchContact({ officeCoverageNote: e.target.value })} style={{ ...adminInputStyle, minHeight: "65px" }} />
        </Field>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          {c.faqs.map((faq: FaqItem, idx: number) => (
            <div key={idx} style={{ padding: "12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", gap: "8px" }}>
                <input
                  type="text"
                  value={faq.q}
                  onChange={(e) => patchContact({ faqs: c.faqs.map((x, i) => (i === idx ? { ...x, q: e.target.value } : x)) })}
                  style={adminInputStyle}
                />
                <button
                  type="button"
                  onClick={() => patchContact({ faqs: c.faqs.filter((_, i) => i !== idx) })}
                  style={{ padding: "8px", borderRadius: "8px", background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.35)", color: "#FCA5A5" }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <textarea
                value={faq.a}
                onChange={(e) => patchContact({ faqs: c.faqs.map((x, i) => (i === idx ? { ...x, a: e.target.value } : x)) })}
                style={{ ...adminInputStyle, minHeight: "60px" }}
              />
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

export function TestimonialsEditor({
  cms,
  onChange,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const list = cms.travinno_testimonials;

  const updateAt = (idx: number, patch: Partial<TestimonialItem>) => {
    onChange({
      ...cms,
      travinno_testimonials: list.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    });
  };

  return (
    <AdminCard
      title={`Traveler Testimonials (${list.length})`}
      action={
        <button
          type="button"
          onClick={() =>
            onChange({
              ...cms,
              travinno_testimonials: [
                ...list,
                {
                  id: Date.now(),
                  name: "New Guest",
                  company: "Custom Holiday",
                  location: "Kerala, India",
                  rating: 5,
                  text: "Share traveler review...",
                  published: true,
                },
              ],
            })
          }
          style={{ display: "inline-flex", alignItems: "center", gap: "5px", padding: "7px 14px", borderRadius: "10px", background: "linear-gradient(135deg, #F3D98B, #D4A94B)", color: "#070B12", fontWeight: 700, border: "none", fontSize: "0.78rem" }}
        >
          <Plus size={14} /> Add Review
        </button>
      }
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
        {list.map((t, idx) => (
          <div key={String(t.id)} style={{ padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", background: "rgba(7,11,18,0.6)", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <button
                type="button"
                onClick={() => updateAt(idx, { published: t.published === false })}
                style={{ padding: "4px 10px", borderRadius: "100px", fontSize: "0.7rem", border: "1px solid rgba(255,255,255,0.2)", background: t.published !== false ? "rgba(20,184,166,0.2)" : "rgba(255,255,255,0.06)", color: t.published !== false ? "#5EEAD4" : "rgba(247,245,239,0.5)" }}
              >
                {t.published !== false ? "Published" : "Hidden"}
              </button>
              <button
                type="button"
                onClick={() => onChange({ ...cms, travinno_testimonials: list.filter((_, i) => i !== idx) })}
                style={{ padding: "6px", borderRadius: "8px", background: "rgba(239,68,68,0.14)", border: "1px solid rgba(239,68,68,0.35)", color: "#FCA5A5" }}
              >
                <Trash2 size={13} />
              </button>
            </div>
            <input type="text" placeholder="Guest Name" value={t.name} onChange={(e) => updateAt(idx, { name: e.target.value })} style={adminInputStyle} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 75px", gap: "6px" }}>
              <input type="text" placeholder="Trip Type" value={t.company} onChange={(e) => updateAt(idx, { company: e.target.value })} style={adminInputStyle} />
              <input type="text" placeholder="Location" value={t.location} onChange={(e) => updateAt(idx, { location: e.target.value })} style={adminInputStyle} />
              <input type="number" min={1} max={5} value={t.rating} onChange={(e) => updateAt(idx, { rating: Math.min(5, Math.max(1, Number(e.target.value) || 5)) })} style={adminInputStyle} />
            </div>
            <textarea value={t.text} onChange={(e) => updateAt(idx, { text: e.target.value })} style={{ ...adminInputStyle, minHeight: "75px" }} />
          </div>
        ))}
      </div>
    </AdminCard>
  );
}

export function MediaLibraryPanel({
  mediaList,
  onMediaUploaded,
}: {
  mediaList: string[];
  onMediaUploaded: (url: string) => void;
}) {
  const [copied, setCopied] = useState("");
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleUpload = async (file: File) => {
    setErr("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload/", { method: "POST", body: fd });
      const json = (await res.json()) as { ok?: boolean; url?: string; error?: string };
      if (!res.ok || !json.ok || !json.url) {
        setErr(json.error || "Upload failed");
        return;
      }
      onMediaUploaded(json.url);
    } catch {
      setErr("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <AdminCard
      title={`Media Library (${mediaList.length} Images)`}
      subtitle="Upload JPG, PNG, or WEBP up to 8 MB — click any asset to copy its path"
      action={
        <>
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "8px 14px", borderRadius: "10px", background: "linear-gradient(135deg, #F3D98B, #D4A94B)", color: "#070B12", fontWeight: 700, border: "none", fontSize: "0.78rem" }}
          >
            <Upload size={14} /> {uploading ? "Uploading..." : "Upload Image"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f);
              e.target.value = "";
            }}
          />
        </>
      }
    >
      {err && <div style={{ color: "#FCA5A5", fontSize: "0.82rem" }}>{err}</div>}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "12px" }}>
        {mediaList.map((imgUrl) => (
          <button
            key={imgUrl}
            type="button"
            onClick={() => {
              navigator.clipboard?.writeText(imgUrl);
              setCopied(imgUrl);
              setTimeout(() => setCopied(""), 1800);
            }}
            style={{
              borderRadius: "12px",
              overflow: "hidden",
              border: copied === imgUrl ? "1px solid #5EEAD4" : "1px solid rgba(255,255,255,0.12)",
              background: "#070B12",
              padding: 0,
              textAlign: "left",
            }}
          >
            <img src={imgUrl} alt={imgUrl} style={{ width: "100%", height: "110px", objectFit: "cover", display: "block" }} />
            <div style={{ padding: "7px 8px", fontSize: "0.7rem", color: copied === imgUrl ? "#5EEAD4" : "rgba(247,245,239,0.75)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {copied === imgUrl ? "Copied path!" : imgUrl}
            </div>
          </button>
        ))}
      </div>
    </AdminCard>
  );
}

export function SeoAndBackupPanel({
  cms,
  onChange,
  onSaveImmediate,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
  onSaveImmediate: (next: SiteCmsData) => Promise<void>;
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState("");

  const updateSeo = (idx: number, patch: Partial<SeoEntry>) => {
    onChange({
      ...cms,
      travinno_seo: cms.travinno_seo.map((s, i) => (i === idx ? { ...s, ...patch } : s)),
    });
  };

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uniway-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importBackup = async (file: File) => {
    try {
      const txt = await file.text();
      const parsed = JSON.parse(txt) as SiteCmsData;
      if (!parsed || !Array.isArray(parsed.travinno_destinations)) {
        setStatusMsg("Invalid backup JSON structure.");
        return;
      }
      await onSaveImmediate(parsed);
      setStatusMsg("Backup restored & saved live.");
    } catch {
      setStatusMsg("Failed to parse JSON backup file.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
      <AdminCard title="SEO & Search Indexing">
        {cms.travinno_seo.map((seo, idx) => (
          <div key={seo.page} style={{ padding: "14px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ color: "#F3D98B", textTransform: "uppercase", fontSize: "0.84rem" }}>Page: {seo.page}</strong>
              <button
                type="button"
                onClick={() => updateSeo(idx, { indexable: !seo.indexable })}
                style={{ padding: "4px 10px", borderRadius: "100px", fontSize: "0.7rem", border: "1px solid rgba(255,255,255,0.2)", background: seo.indexable ? "rgba(20,184,166,0.2)" : "rgba(239,68,68,0.16)", color: seo.indexable ? "#5EEAD4" : "#FCA5A5" }}
              >
                {seo.indexable ? "Indexable" : "NoIndex"}
              </button>
            </div>
            <Field label="Meta Title">
              <input type="text" value={seo.title} onChange={(e) => updateSeo(idx, { title: e.target.value })} style={adminInputStyle} />
            </Field>
            <Field label="Meta Description">
              <textarea value={seo.description} onChange={(e) => updateSeo(idx, { description: e.target.value })} style={{ ...adminInputStyle, minHeight: "60px" }} />
            </Field>
          </div>
        ))}
      </AdminCard>

      <AdminCard title="Full Website JSON Backup & Restore" subtitle="Download a full snapshot before major changes">
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={downloadBackup}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", borderRadius: "10px", background: "rgba(94,234,212,0.16)", border: "1px solid rgba(94,234,212,0.4)", color: "#5EEAD4", fontSize: "0.82rem", fontWeight: 600 }}
          >
            <Download size={15} /> Export JSON Snapshot
          </button>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "10px 16px", borderRadius: "10px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.2)", color: "#F7F5EF", fontSize: "0.82rem", fontWeight: 600 }}
          >
            <Upload size={15} /> Restore from JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            style={{ display: "none" }}
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importBackup(f);
              e.target.value = "";
            }}
          />
        </div>
        {statusMsg && <div style={{ fontSize: "0.82rem", color: "#5EEAD4" }}>{statusMsg}</div>}
      </AdminCard>
    </div>
  );
}

export function AdminSecurityPanel({ currentUsername }: { currentUsername: string }) {
  const [newUsername, setNewUsername] = useState(currentUsername);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const handleRotate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (newPassword.length < 10) {
      setFeedback({ ok: false, msg: "New password must be at least 10 characters." });
      return;
    }
    if (newPassword !== confirmPassword) {
      setFeedback({ ok: false, msg: "New passwords do not match." });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/admin/password/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword,
          newPassword,
          newUsername: newUsername.trim(),
        }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setFeedback({ ok: false, msg: json.error || "Unable to update credentials." });
        return;
      }
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setFeedback({
        ok: true,
        msg: "Admin password rotated with fresh random scrypt salt & old sessions invalidated.",
      });
    } catch {
      setFeedback({ ok: false, msg: "Network error updating password." });
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminCard
      title="Admin Password & Security"
      subtitle="Passwords are never stored or transmitted back — only a salted scrypt hash is saved on the server"
    >
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 14px", borderRadius: "12px", background: "rgba(94,234,212,0.08)", border: "1px solid rgba(94,234,212,0.28)", fontSize: "0.82rem", color: "#5EEAD4" }}>
        <ShieldCheck size={17} style={{ flexShrink: 0 }} />
        <span>Signed HttpOnly session active • Salted Scrypt verification • Brute-force rate limit enabled (5 attempts / 15 min)</span>
      </div>

      {feedback && (
        <div
          style={{
            padding: "10px 12px",
            borderRadius: "10px",
            fontSize: "0.82rem",
            background: feedback.ok ? "rgba(20,184,166,0.16)" : "rgba(239,68,68,0.14)",
            border: `1px solid ${feedback.ok ? "rgba(94,234,212,0.45)" : "rgba(239,68,68,0.4)"}`,
            color: feedback.ok ? "#5EEAD4" : "#FCA5A5",
          }}
        >
          {feedback.msg}
        </div>
      )}

      <form onSubmit={handleRotate} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "12px" }}>
        <Field label="Admin Username">
          <input type="text" autoComplete="username" value={newUsername} onChange={(e) => setNewUsername(e.target.value)} style={adminInputStyle} />
        </Field>
        <Field label="Current Password">
          <input type="password" autoComplete="current-password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} style={adminInputStyle} />
        </Field>
        <Field label="New Password (min 10 chars)">
          <input type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} style={adminInputStyle} />
        </Field>
        <Field label="Confirm New Password">
          <input type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} style={adminInputStyle} />
        </Field>
        <div style={{ gridColumn: "1 / -1", display: "flex", justifyContent: "flex-start", marginTop: "4px" }}>
          <button
            type="submit"
            disabled={saving}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 18px",
              borderRadius: "10px",
              background: "linear-gradient(135deg, #F3D98B, #D4A94B)",
              color: "#070B12",
              fontWeight: 700,
              border: "none",
              fontSize: "0.82rem",
            }}
          >
            <KeyRound size={15} /> {saving ? "Rotating..." : "Rotate Admin Password"}
          </button>
        </div>
      </form>
    </AdminCard>
  );
}

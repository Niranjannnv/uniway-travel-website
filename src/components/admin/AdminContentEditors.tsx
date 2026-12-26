"use client";

import React, { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  Download,
  Film,
  Image as ImageIcon,
  KeyRound,
  Loader2,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
} from "lucide-react";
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
  VideoPickerField,
} from "@/components/admin/AdminUiPrimitives";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function SiteSettingsEditor({
  cms,
  onChange,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
}) {
  const s = cms.siteSettings;
  const patch = (next: Partial<typeof s>) =>
    onChange({ ...cms, siteSettings: { ...s, ...next } });

  return (
    <div className="flex flex-col gap-5">
      <AdminCard
        title="Feature Controls & Live Switches"
        subtitle="Control global behavior instantaneously"
      >
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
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
            onChange={(val) =>
              patch({ announcementBar: { ...s.announcementBar, enabled: val } })
            }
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
            <Textarea
              value={s.maintenanceMessage}
              onChange={(e) => patch({ maintenanceMessage: e.target.value })}
            />
          </Field>
        )}

        {s.announcementBar.enabled && (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[2fr_1fr_1fr]">
            <Field label="Announcement Text">
              <Input
                value={s.announcementBar.text}
                onChange={(e) =>
                  patch({
                    announcementBar: { ...s.announcementBar, text: e.target.value },
                  })
                }
              />
            </Field>
            <Field label="Link Label">
              <Input
                value={s.announcementBar.linkLabel}
                onChange={(e) =>
                  patch({
                    announcementBar: { ...s.announcementBar, linkLabel: e.target.value },
                  })
                }
              />
            </Field>
            <Field label="Link URL">
              <Input
                value={s.announcementBar.linkHref}
                onChange={(e) =>
                  patch({
                    announcementBar: { ...s.announcementBar, linkHref: e.target.value },
                  })
                }
              />
            </Field>
          </div>
        )}
      </AdminCard>

      <AdminCard
        title="Brand, Contact & Kerala Head Office"
        subtitle="Propagates to Navbar, Footer, Contact, Stories, and Package pages"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Brand Name">
            <Input
              value={s.brandName}
              onChange={(e) => patch({ brandName: e.target.value })}
            />
          </Field>
          <Field label="Loader Tagline">
            <Input
              value={s.brandTagline}
              onChange={(e) => patch({ brandTagline: e.target.value })}
            />
          </Field>
          <Field label="Phone Display">
            <Input
              value={s.phoneDisplay}
              onChange={(e) => {
                const digits = e.target.value.replace(/[^\d+]/g, "");
                patch({ phoneDisplay: e.target.value, phoneHref: `tel:${digits}` });
              }}
            />
          </Field>
          <Field label="WhatsApp Number (digits only)">
            <Input
              value={s.whatsappNumber}
              onChange={(e) =>
                patch({ whatsappNumber: e.target.value.replace(/\D/g, "") })
              }
            />
          </Field>
          <Field label="Contact Email">
            <Input
              type="email"
              value={s.email}
              onChange={(e) => patch({ email: e.target.value })}
            />
          </Field>
          <Field label="Office Title">
            <Input
              value={s.officeTitle}
              onChange={(e) => patch({ officeTitle: e.target.value })}
            />
          </Field>
          <Field label="Office Subtitle / Entity">
            <Input
              value={s.officeEntity}
              onChange={(e) => patch({ officeEntity: e.target.value })}
            />
          </Field>
          <Field label="Office Address">
            <Input
              value={s.officeAddress}
              onChange={(e) => patch({ officeAddress: e.target.value })}
            />
          </Field>
          <Field label="Office Hours">
            <Input
              value={s.officeHours}
              onChange={(e) => patch({ officeHours: e.target.value })}
            />
          </Field>
          <Field label="Copyright Text">
            <Input
              value={s.copyrightText}
              onChange={(e) => patch({ copyrightText: e.target.value })}
            />
          </Field>
        </div>

        <Field label="Footer Brand Summary">
          <Textarea
            value={s.footerDescription}
            onChange={(e) => patch({ footerDescription: e.target.value })}
          />
        </Field>
        <Field label="Footer Office Coverage Note">
          <Textarea
            value={s.officeRegionNote}
            onChange={(e) => patch({ officeRegionNote: e.target.value })}
          />
        </Field>

        <div className="flex flex-col gap-2">
          <Label>Social Media Links</Label>
          {s.socialLinks.map((soc, idx) => (
            <div
              key={soc.id}
              className="grid grid-cols-[100px_1fr_auto] items-center gap-2.5"
            >
              <span className="text-sm font-medium capitalize text-primary">
                {soc.id}
              </span>
              <Input
                type="url"
                value={soc.href}
                onChange={(e) => {
                  const next = s.socialLinks.map((item, i) =>
                    i === idx ? { ...item, href: e.target.value } : item
                  );
                  patch({ socialLinks: next });
                }}
              />
              <Button
                type="button"
                size="sm"
                variant={soc.enabled ? "accent" : "outline"}
                onClick={() => {
                  const next = s.socialLinks.map((item, i) =>
                    i === idx ? { ...item, enabled: !item.enabled } : item
                  );
                  patch({ socialLinks: next });
                }}
              >
                {soc.enabled ? "Shown" : "Hidden"}
              </Button>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  );
}

type HeroVideoClip = { id: string; src: string; type: string; poster: string };

function HeroVideoListEditor({
  title,
  subtitle,
  clips,
  onChange,
  mediaList,
  videoList,
  onMediaUploaded,
  onVideoUploaded,
  fallbackPoster,
}: {
  title: string;
  subtitle: string;
  clips: HeroVideoClip[];
  onChange: (next: HeroVideoClip[]) => void;
  mediaList: string[];
  videoList: string[];
  onMediaUploaded: (url: string) => void;
  onVideoUploaded: (url: string) => void;
  fallbackPoster: string;
}) {
  const moveClip = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= clips.length) return;
    const copy = [...clips];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const patchClip = (idx: number, patch: Partial<HeroVideoClip>) => {
    onChange(clips.map((c, i) => (i === idx ? { ...c, ...patch } : c)));
  };

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-background/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-semibold text-foreground">
            {title} ({clips.length})
          </h4>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={() =>
            onChange([
              ...clips,
              {
                id: `clip-${Date.now()}`,
                src: videoList[0] || "",
                type: "video/mp4",
                poster: fallbackPoster || "",
              },
            ])
          }
        >
          <Plus className="size-4" /> Add Video Clip
        </Button>
      </div>

      {clips.length === 0 ? (
        <div className="rounded-lg border border-dashed border-white/15 px-4 py-5 text-center text-xs text-muted-foreground">
          No video clips configured. The fallback poster image will be shown.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {clips.map((clip, idx) => (
            <div
              key={clip.id || idx}
              className="flex flex-col gap-3 rounded-xl border border-white/10 bg-card/70 p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className="text-xs">
                  Clip #{idx + 1} • {clip.type || "video/mp4"}
                </Badge>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    disabled={idx === 0}
                    onClick={() => moveClip(idx, -1)}
                    title="Move Up"
                  >
                    <ArrowUp className="size-3.5" />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="outline"
                    disabled={idx === clips.length - 1}
                    onClick={() => moveClip(idx, 1)}
                    title="Move Down"
                  >
                    <ArrowDown className="size-3.5" />
                  </Button>
                  <Button
                    type="button"
                    size="icon-sm"
                    variant="destructive"
                    onClick={() =>
                      onChange(clips.filter((_, i) => i !== idx))
                    }
                    title="Remove Clip"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>

              <VideoPickerField
                label="Video File (MP4 or WEBM)"
                value={clip.src}
                onChange={(url) =>
                  patchClip(idx, {
                    src: url,
                    type: url.toLowerCase().endsWith(".webm")
                      ? "video/webm"
                      : "video/mp4",
                  })
                }
                videoList={videoList}
                onVideoUploaded={onVideoUploaded}
              />

              <ImagePickerField
                label="Clip Poster Image (shown before video plays)"
                value={clip.poster}
                onChange={(url) => patchClip(idx, { poster: url })}
                mediaList={mediaList}
                onMediaUploaded={onMediaUploaded}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function HomePageEditor({
  cms,
  onChange,
  mediaList,
  videoList = [],
  onMediaUploaded,
  onVideoUploaded,
}: {
  cms: SiteCmsData;
  onChange: (next: SiteCmsData) => void;
  mediaList: string[];
  videoList?: string[];
  onMediaUploaded: (url: string) => void;
  onVideoUploaded?: (url: string) => void;
}) {
  const h = cms.homePage;
  const patchHome = (next: Partial<typeof h>) =>
    onChange({ ...cms, homePage: { ...h, ...next } });
  const handleVideoUploaded = onVideoUploaded ?? onMediaUploaded;

  return (
    <div className="flex flex-col gap-5">
      <AdminCard
        title="Hero Banner & Background Videos"
        subtitle="Edit hero text, fallback poster, and rotating desktop/mobile background videos"
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Field label="Main Headline">
            <Input
              value={h.hero.headline}
              onChange={(e) =>
                patchHome({ hero: { ...h.hero, headline: e.target.value } })
              }
            />
          </Field>
          <Field label="Subhead Pill">
            <Input
              value={h.hero.badge}
              onChange={(e) =>
                patchHome({ hero: { ...h.hero, badge: e.target.value } })
              }
            />
          </Field>
          <Field label="Primary CTA Label">
            <Input
              value={h.hero.primaryCtaLabel}
              onChange={(e) =>
                patchHome({
                  hero: { ...h.hero, primaryCtaLabel: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Primary CTA Link">
            <Input
              value={h.hero.primaryCtaHref}
              onChange={(e) =>
                patchHome({
                  hero: { ...h.hero, primaryCtaHref: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Secondary CTA Label">
            <Input
              value={h.hero.secondaryCtaLabel}
              onChange={(e) =>
                patchHome({
                  hero: { ...h.hero, secondaryCtaLabel: e.target.value },
                })
              }
            />
          </Field>
          <Field label="Secondary CTA Link">
            <Input
              value={h.hero.secondaryCtaHref}
              onChange={(e) =>
                patchHome({
                  hero: { ...h.hero, secondaryCtaHref: e.target.value },
                })
              }
            />
          </Field>
        </div>
        <ImagePickerField
          label="Hero Fallback Poster Image"
          value={h.hero.fallbackPoster}
          onChange={(url) =>
            patchHome({ hero: { ...h.hero, fallbackPoster: url } })
          }
          mediaList={mediaList}
          onMediaUploaded={onMediaUploaded}
        />

        <div className="grid grid-cols-1 gap-4 pt-2 xl:grid-cols-2">
          <HeroVideoListEditor
            title="Desktop Hero Videos"
            subtitle="Played in sequence on desktop screens"
            clips={h.hero.desktopVideos || []}
            onChange={(next) =>
              patchHome({ hero: { ...h.hero, desktopVideos: next } })
            }
            mediaList={mediaList}
            videoList={videoList}
            onMediaUploaded={onMediaUploaded}
            onVideoUploaded={handleVideoUploaded}
            fallbackPoster={h.hero.fallbackPoster}
          />
          <HeroVideoListEditor
            title="Mobile Hero Videos"
            subtitle="Played in sequence on mobile screens"
            clips={h.hero.mobileVideos || []}
            onChange={(next) =>
              patchHome({ hero: { ...h.hero, mobileVideos: next } })
            }
            mediaList={mediaList}
            videoList={videoList}
            onMediaUploaded={onMediaUploaded}
            onVideoUploaded={handleVideoUploaded}
            fallbackPoster={h.hero.fallbackPoster}
          />
        </div>
      </AdminCard>

      <AdminCard title="Our Story & Counters">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Section Badge">
            <Input
              value={h.story.badge}
              onChange={(e) =>
                patchHome({ story: { ...h.story, badge: e.target.value } })
              }
            />
          </Field>
          <Field label="Title Prefix">
            <Input
              value={h.story.titlePrefix}
              onChange={(e) =>
                patchHome({ story: { ...h.story, titlePrefix: e.target.value } })
              }
            />
          </Field>
          <Field label="Script Accent Word">
            <Input
              value={h.story.titleScript}
              onChange={(e) =>
                patchHome({ story: { ...h.story, titleScript: e.target.value } })
              }
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {h.story.stats.map((st, idx) => (
            <div
              key={idx}
              className="grid grid-cols-[1fr_76px] gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <Input
                type="number"
                value={st.target}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) =>
                    i === idx ? { ...x, target: Number(e.target.value) || 0 } : x
                  );
                  patchHome({ story: { ...h.story, stats: next } });
                }}
              />
              <Input
                placeholder="Suffix"
                value={st.suffix}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) =>
                    i === idx ? { ...x, suffix: e.target.value } : x
                  );
                  patchHome({ story: { ...h.story, stats: next } });
                }}
              />
              <Input
                value={st.line1}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) =>
                    i === idx ? { ...x, line1: e.target.value } : x
                  );
                  patchHome({ story: { ...h.story, stats: next } });
                }}
              />
              <Input
                value={st.line2}
                onChange={(e) => {
                  const next = h.story.stats.map((x, i) =>
                    i === idx ? { ...x, line2: e.target.value } : x
                  );
                  patchHome({ story: { ...h.story, stats: next } });
                }}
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
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="Badge">
            <Input
              value={h.destinationsHeader.badge}
              onChange={(e) =>
                patchHome({
                  destinationsHeader: {
                    ...h.destinationsHeader,
                    badge: e.target.value,
                  },
                })
              }
            />
          </Field>
          <Field label="Title Prefix">
            <Input
              value={h.destinationsHeader.titlePrefix}
              onChange={(e) =>
                patchHome({
                  destinationsHeader: {
                    ...h.destinationsHeader,
                    titlePrefix: e.target.value,
                  },
                })
              }
            />
          </Field>
          <Field label="Script Word">
            <Input
              value={h.destinationsHeader.titleScript}
              onChange={(e) =>
                patchHome({
                  destinationsHeader: {
                    ...h.destinationsHeader,
                    titleScript: e.target.value,
                  },
                })
              }
            />
          </Field>
          <Field label="Button Label">
            <Input
              value={h.destinationsHeader.ctaLabel}
              onChange={(e) =>
                patchHome({
                  destinationsHeader: {
                    ...h.destinationsHeader,
                    ctaLabel: e.target.value,
                  },
                })
              }
            />
          </Field>
        </div>
        <Field label="Subtitle">
          <Textarea
            value={h.destinationsHeader.subtitle}
            onChange={(e) =>
              patchHome({
                destinationsHeader: {
                  ...h.destinationsHeader,
                  subtitle: e.target.value,
                },
              })
            }
          />
        </Field>
      </AdminCard>

      <AdminCard title="Expertise Cards & Journey Milestones">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {h.expertise.cards.map((c: CardCopy, idx: number) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <Input
                value={c.code}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) =>
                    i === idx ? { ...x, code: e.target.value } : x
                  );
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
                className="font-mono text-xs text-primary"
              />
              <Input
                value={c.title}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) =>
                    i === idx ? { ...x, title: e.target.value } : x
                  );
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
              />
              <Textarea
                value={c.desc}
                onChange={(e) => {
                  const cards = h.expertise.cards.map((x, i) =>
                    i === idx ? { ...x, desc: e.target.value } : x
                  );
                  patchHome({ expertise: { ...h.expertise, cards } });
                }}
                className="min-h-[64px] text-xs"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-2 lg:grid-cols-3">
          {h.journey.milestones.map((m: JourneyMilestone, idx: number) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <div className="flex gap-2">
                <Input
                  value={m.code}
                  onChange={(e) => {
                    const milestones = h.journey.milestones.map((x, i) =>
                      i === idx ? { ...x, code: e.target.value } : x
                    );
                    patchHome({ journey: { ...h.journey, milestones } });
                  }}
                />
                <Input
                  value={m.year}
                  onChange={(e) => {
                    const milestones = h.journey.milestones.map((x, i) =>
                      i === idx ? { ...x, year: e.target.value } : x
                    );
                    patchHome({ journey: { ...h.journey, milestones } });
                  }}
                  className="w-28"
                />
              </div>
              <Input
                value={m.title}
                onChange={(e) => {
                  const milestones = h.journey.milestones.map((x, i) =>
                    i === idx ? { ...x, title: e.target.value } : x
                  );
                  patchHome({ journey: { ...h.journey, milestones } });
                }}
              />
              <Textarea
                value={m.desc}
                onChange={(e) => {
                  const milestones = h.journey.milestones.map((x, i) =>
                    i === idx ? { ...x, desc: e.target.value } : x
                  );
                  patchHome({ journey: { ...h.journey, milestones } });
                }}
                className="min-h-[64px] text-xs"
              />
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard title="Why Uniway & Contact CTA">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {h.whySection.cards.map((c, idx) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <Input
                value={c.title}
                onChange={(e) => {
                  const cards = h.whySection.cards.map((x, i) =>
                    i === idx ? { ...x, title: e.target.value } : x
                  );
                  patchHome({ whySection: { ...h.whySection, cards } });
                }}
              />
              <Textarea
                value={c.desc}
                onChange={(e) => {
                  const cards = h.whySection.cards.map((x, i) =>
                    i === idx ? { ...x, desc: e.target.value } : x
                  );
                  patchHome({ whySection: { ...h.whySection, cards } });
                }}
                className="min-h-[64px] text-xs"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
          <Field label="CTA Badge">
            <Input
              value={h.contactCta.badge}
              onChange={(e) =>
                patchHome({
                  contactCta: { ...h.contactCta, badge: e.target.value },
                })
              }
            />
          </Field>
          <Field label="CTA Heading">
            <Input
              value={h.contactCta.titlePrefix}
              onChange={(e) =>
                patchHome({
                  contactCta: { ...h.contactCta, titlePrefix: e.target.value },
                })
              }
            />
          </Field>
          <Field label="CTA Script">
            <Input
              value={h.contactCta.titleScript}
              onChange={(e) =>
                patchHome({
                  contactCta: { ...h.contactCta, titleScript: e.target.value },
                })
              }
            />
          </Field>
        </div>
        <Field label="CTA Description">
          <Input
            value={h.contactCta.description}
            onChange={(e) =>
              patchHome({
                contactCta: { ...h.contactCta, description: e.target.value },
              })
            }
          />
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
  const patchAbout = (next: Partial<typeof a>) =>
    onChange({ ...cms, aboutPage: { ...a, ...next } });
  const patchContact = (next: Partial<typeof c>) =>
    onChange({ ...cms, contactPage: { ...c, ...next } });

  const updateChapter = (idx: number, patch: Partial<AboutChapter>) => {
    const chapters = a.chapters.map((ch, i) => (i === idx ? { ...ch, ...patch } : ch));
    patchAbout({ chapters });
  };

  return (
    <div className="flex flex-col gap-5">
      <AdminCard title="About Page & Purpose / Mission / Vision">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Hero Badge">
            <Input
              value={a.heroBadge}
              onChange={(e) => patchAbout({ heroBadge: e.target.value })}
            />
          </Field>
          <Field label="Hero Title">
            <Input
              value={a.heroTitlePrefix}
              onChange={(e) => patchAbout({ heroTitlePrefix: e.target.value })}
            />
          </Field>
          <Field label="Hero Script Word">
            <Input
              value={a.heroScriptWord}
              onChange={(e) => patchAbout({ heroScriptWord: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Hero Intro">
          <Textarea
            value={a.heroDescription}
            onChange={(e) => patchAbout({ heroDescription: e.target.value })}
          />
        </Field>
        <ImagePickerField
          label="About Hero Photo"
          value={a.heroImage}
          onChange={(heroImage) => patchAbout({ heroImage })}
          mediaList={mediaList}
          onMediaUploaded={onMediaUploaded}
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Field label="Mission Title">
            <Input
              value={a.missionTitle}
              onChange={(e) => patchAbout({ missionTitle: e.target.value })}
            />
          </Field>
          <Field label="Vision Title">
            <Input
              value={a.visionTitle}
              onChange={(e) => patchAbout({ visionTitle: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Mission Statement">
          <Textarea
            value={a.missionText}
            onChange={(e) => patchAbout({ missionText: e.target.value })}
          />
        </Field>
        <Field label="Vision Statement">
          <Textarea
            value={a.visionText}
            onChange={(e) => patchAbout({ visionText: e.target.value })}
          />
        </Field>
      </AdminCard>

      <AdminCard title={`History Passport Book Chapters (${a.chapters.length})`}>
        {a.chapters.map((ch, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-3 rounded-xl border border-white/10 bg-background/60 p-4"
          >
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-[90px_1fr_1fr_1fr]">
              <Input
                value={ch.year}
                onChange={(e) => updateChapter(idx, { year: e.target.value })}
              />
              <Input
                value={ch.city}
                onChange={(e) => updateChapter(idx, { city: e.target.value })}
              />
              <Input
                value={ch.title}
                onChange={(e) => updateChapter(idx, { title: e.target.value })}
              />
              <Input
                value={ch.action}
                onChange={(e) => updateChapter(idx, { action: e.target.value })}
              />
            </div>
            <Textarea
              value={ch.story}
              onChange={(e) => updateChapter(idx, { story: e.target.value })}
            />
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
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              patchContact({
                faqs: [...c.faqs, { q: "New FAQ Question?", a: "Answer details..." }],
              })
            }
            className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
          >
            <Plus className="size-3.5" /> Add FAQ
          </Button>
        }
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Field label="Hero Headline">
            <Input
              value={c.heroTitlePrefix}
              onChange={(e) => patchContact({ heroTitlePrefix: e.target.value })}
            />
          </Field>
          <Field label="Script Accent">
            <Input
              value={c.heroScriptWord}
              onChange={(e) => patchContact({ heroScriptWord: e.target.value })}
            />
          </Field>
          <Field label="Submit Button Label">
            <Input
              value={c.formSubmitLabel}
              onChange={(e) => patchContact({ formSubmitLabel: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Contact Hero Subtext">
          <Input
            value={c.heroDescription}
            onChange={(e) => patchContact({ heroDescription: e.target.value })}
          />
        </Field>
        <Field label="Office Coverage Note">
          <Textarea
            value={c.officeCoverageNote}
            onChange={(e) => patchContact({ officeCoverageNote: e.target.value })}
          />
        </Field>

        <div className="flex flex-col gap-2.5">
          {c.faqs.map((faq: FaqItem, idx: number) => (
            <div
              key={idx}
              className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
            >
              <div className="flex gap-2">
                <Input
                  value={faq.q}
                  onChange={(e) =>
                    patchContact({
                      faqs: c.faqs.map((x, i) =>
                        i === idx ? { ...x, q: e.target.value } : x
                      ),
                    })
                  }
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() =>
                    patchContact({ faqs: c.faqs.filter((_, i) => i !== idx) })
                  }
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
              <Textarea
                value={faq.a}
                onChange={(e) =>
                  patchContact({
                    faqs: c.faqs.map((x, i) =>
                      i === idx ? { ...x, a: e.target.value } : x
                    ),
                  })
                }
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
  const list = cms.uniwaytravel_testimonials;

  const updateAt = (idx: number, patch: Partial<TestimonialItem>) => {
    onChange({
      ...cms,
      uniwaytravel_testimonials: list.map((item, i) =>
        i === idx ? { ...item, ...patch } : item
      ),
    });
  };

  return (
    <AdminCard
      title={`Traveler Testimonials (${list.length})`}
      action={
        <Button
          type="button"
          size="sm"
          onClick={() =>
            onChange({
              ...cms,
              uniwaytravel_testimonials: [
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
        >
          <Plus className="size-4" /> Add Review
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        {list.map((t, idx) => (
          <div
            key={String(t.id)}
            className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-background/60 p-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <Button
                type="button"
                size="sm"
                variant={t.published !== false ? "accent" : "outline"}
                onClick={() => updateAt(idx, { published: t.published === false })}
                className="h-7 rounded-full text-xs"
              >
                {t.published !== false ? "Published" : "Hidden"}
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="icon-sm"
                onClick={() =>
                  onChange({
                    ...cms,
                    uniwaytravel_testimonials: list.filter((_, i) => i !== idx),
                  })
                }
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
            <Input
              placeholder="Guest Name"
              value={t.name}
              onChange={(e) => updateAt(idx, { name: e.target.value })}
            />
            <div className="grid grid-cols-[1fr_1fr_70px] gap-1.5">
              <Input
                placeholder="Trip Type"
                value={t.company}
                onChange={(e) => updateAt(idx, { company: e.target.value })}
              />
              <Input
                placeholder="Location"
                value={t.location}
                onChange={(e) => updateAt(idx, { location: e.target.value })}
              />
              <Input
                type="number"
                min={1}
                max={5}
                value={t.rating}
                onChange={(e) =>
                  updateAt(idx, {
                    rating: Math.min(5, Math.max(1, Number(e.target.value) || 5)),
                  })
                }
              />
            </div>
            <Textarea
              value={t.text}
              onChange={(e) => updateAt(idx, { text: e.target.value })}
            />
          </div>
        ))}
      </div>
    </AdminCard>
  );
}

export function MediaLibraryPanel({
  mediaList,
  videoList = [],
  onMediaUploaded,
  onVideoUploaded,
  onMediaDeleted,
}: {
  mediaList: string[];
  videoList?: string[];
  onMediaUploaded: (url: string) => void;
  onVideoUploaded?: (url: string) => void;
  onMediaDeleted?: (url: string, kind: "image" | "video") => void;
}) {
  const [filterKind, setFilterKind] = useState<"all" | "image" | "video">("all");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState("");
  const [uploadingKind, setUploadingKind] = useState<"image" | "video" | null>(
    null
  );
  const [deletingUrl, setDeletingUrl] = useState("");
  const [err, setErr] = useState("");
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const handleUpload = async (file: File, kind: "image" | "video") => {
    setErr("");
    setUploadingKind(kind);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload/", { method: "POST", body: fd });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        kind?: "image" | "video";
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        setErr(json.error || "Upload failed");
        return;
      }
      if (json.kind === "video") {
        (onVideoUploaded ?? onMediaUploaded)(json.url);
      } else {
        onMediaUploaded(json.url);
      }
    } catch {
      setErr("Upload failed");
    } finally {
      setUploadingKind(null);
    }
  };

  const handleDelete = async (url: string, kind: "image" | "video") => {
    setErr("");
    setDeletingUrl(url);
    try {
      const res = await fetch("/api/admin/upload/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const json = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setErr(json.error || "Delete failed");
        return;
      }
      onMediaDeleted?.(url, kind);
    } catch {
      setErr("Network error deleting asset.");
    } finally {
      setDeletingUrl("");
    }
  };

  const items: { url: string; kind: "image" | "video" }[] = [
    ...mediaList.map((url) => ({ url, kind: "image" as const })),
    ...videoList.map((url) => ({ url, kind: "video" as const })),
  ].filter((item) => {
    if (filterKind !== "all" && item.kind !== filterKind) return false;
    if (
      search.trim() &&
      !item.url.toLowerCase().includes(search.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  return (
    <AdminCard
      title={`Media Library (${mediaList.length} Images • ${videoList.length} Videos)`}
      subtitle="Upload JPG/PNG/WEBP images (up to 8 MB) or MP4/WEBM videos (up to 50 MB)"
      action={
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            disabled={uploadingKind !== null}
            onClick={() => imageInputRef.current?.click()}
          >
            {uploadingKind === "image" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <ImageIcon className="size-4" />
            )}
            {uploadingKind === "image" ? "Uploading..." : "Upload Image"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="accent"
            disabled={uploadingKind !== null}
            onClick={() => videoInputRef.current?.click()}
          >
            {uploadingKind === "video" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Film className="size-4" />
            )}
            {uploadingKind === "video" ? "Uploading..." : "Upload Video"}
          </Button>
          <input
            ref={imageInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f, "image");
              e.target.value = "";
            }}
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/mp4,video/webm"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f, "video");
              e.target.value = "";
            }}
          />
        </div>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: `All (${mediaList.length + videoList.length})` },
              { id: "image", label: `Images (${mediaList.length})` },
              { id: "video", label: `Videos (${videoList.length})` },
            ] as const
          ).map((tab) => (
            <Button
              key={tab.id}
              type="button"
              size="sm"
              variant={filterKind === tab.id ? "accent" : "outline"}
              onClick={() => setFilterKind(tab.id)}
              className="h-8 rounded-lg text-xs"
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by filename or path..."
            className="h-8 pl-9 text-xs"
          />
        </div>
      </div>

      {err && (
        <Alert variant="destructive">
          <AlertDescription>{err}</AlertDescription>
        </Alert>
      )}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/15 bg-background/40 px-4 py-10 text-center text-sm text-muted-foreground">
          No media assets match this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {items.map(({ url, kind }) => {
            const isUpload =
              url.startsWith("/images/uploads/") ||
              url.startsWith("/videos/uploads/");
            const isCopied = copied === url;

            return (
              <div
                key={url}
                className={`flex flex-col overflow-hidden rounded-xl border bg-background transition-all ${
                  isCopied
                    ? "border-teal-400 ring-2 ring-teal-400/25"
                    : "border-white/12 hover:border-white/25"
                }`}
              >
                <div className="relative h-32 w-full bg-black/70">
                  {kind === "video" ? (
                    <video
                      src={url}
                      muted
                      playsInline
                      controls
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={url}
                      alt={url}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <Badge
                    variant="secondary"
                    className="pointer-events-none absolute left-2 top-2 bg-black/70 text-[10px] uppercase text-white"
                  >
                    {kind}
                  </Badge>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-2 p-2.5">
                  <div
                    className="truncate text-[11px] text-muted-foreground"
                    title={url}
                  >
                    {url}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant={isCopied ? "accent" : "outline"}
                      className="h-7 flex-1 text-[11px]"
                      onClick={() => {
                        navigator.clipboard?.writeText(url);
                        setCopied(url);
                        setTimeout(() => setCopied(""), 1800);
                      }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="size-3.5" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" /> Copy Path
                        </>
                      )}
                    </Button>
                    {isUpload && onMediaDeleted && (
                      <Button
                        type="button"
                        size="icon-sm"
                        variant="destructive"
                        disabled={deletingUrl === url}
                        onClick={() => handleDelete(url, kind)}
                        title="Delete uploaded file"
                        className="h-7 w-7"
                      >
                        {deletingUrl === url ? (
                          <Loader2 className="size-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="size-3.5" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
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
      uniwaytravel_seo: cms.uniwaytravel_seo.map((s, i) =>
        i === idx ? { ...s, ...patch } : s
      ),
    });
  };

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify(cms, null, 2)], {
      type: "application/json",
    });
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
      if (!parsed || !Array.isArray(parsed.uniwaytravel_destinations)) {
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
    <div className="flex flex-col gap-5">
      <AdminCard title="SEO & Search Indexing">
        {cms.uniwaytravel_seo.map((seo, idx) => (
          <div
            key={seo.page}
            className="flex flex-col gap-2.5 rounded-xl border border-white/10 bg-background/50 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold uppercase text-primary">
                Page: {seo.page}
              </span>
              <Badge
                variant={seo.indexable ? "accent" : "destructive"}
                className="cursor-pointer"
                onClick={() => updateSeo(idx, { indexable: !seo.indexable })}
              >
                {seo.indexable ? "Indexable" : "NoIndex"}
              </Badge>
            </div>
            <Field label="Meta Title">
              <Input
                value={seo.title}
                onChange={(e) => updateSeo(idx, { title: e.target.value })}
              />
            </Field>
            <Field label="Meta Description">
              <Textarea
                value={seo.description}
                onChange={(e) => updateSeo(idx, { description: e.target.value })}
              />
            </Field>
          </div>
        ))}
      </AdminCard>

      <AdminCard
        title="Full Website JSON Backup & Restore"
        subtitle="Download a full snapshot before major changes"
      >
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="accent" onClick={downloadBackup}>
            <Download className="size-4" /> Export JSON Snapshot
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={() => fileRef.current?.click()}
          >
            <Upload className="size-4" /> Restore from JSON
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) importBackup(f);
              e.target.value = "";
            }}
          />
        </div>
        {statusMsg && <div className="text-sm text-teal-300">{statusMsg}</div>}
      </AdminCard>
    </div>
  );
}

export function AdminSecurityPanel({
  currentUsername,
}: {
  currentUsername: string;
}) {
  const [newUsername, setNewUsername] = useState(currentUsername);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  const handleRotate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    if (newPassword.length < 10) {
      setFeedback({
        ok: false,
        msg: "New password must be at least 10 characters.",
      });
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
        setFeedback({
          ok: false,
          msg: json.error || "Unable to update credentials.",
        });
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
      <Alert variant="success">
        <ShieldCheck className="size-4 shrink-0" />
        <AlertDescription>
          Signed HttpOnly session active • Salted Scrypt verification • Brute-force
          rate limit enabled (5 attempts / 15 min)
        </AlertDescription>
      </Alert>

      {feedback && (
        <Alert variant={feedback.ok ? "success" : "destructive"}>
          <AlertDescription>{feedback.msg}</AlertDescription>
        </Alert>
      )}

      <form
        onSubmit={handleRotate}
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Field label="Admin Username">
          <Input
            autoComplete="username"
            value={newUsername}
            onChange={(e) => setNewUsername(e.target.value)}
          />
        </Field>
        <Field label="Current Password">
          <Input
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </Field>
        <Field label="New Password (min 10 chars)">
          <Input
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </Field>
        <Field label="Confirm New Password">
          <Input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </Field>
        <div className="col-span-full pt-1">
          <Button type="submit" disabled={saving}>
            <KeyRound className="size-4" />
            {saving ? "Rotating..." : "Rotate Admin Password"}
          </Button>
        </div>
      </form>
    </AdminCard>
  );
}

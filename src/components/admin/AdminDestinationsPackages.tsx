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
} from "@/components/admin/AdminUiPrimitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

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
  const items = cms.uniwaytravel_destinations;
  const active = items[selectedIdx] || items[0];

  const updateAt = (idx: number, patch: Partial<DestinationItem>) => {
    const next = items.map((d, i) => (i === idx ? { ...d, ...patch } : d));
    onChange({ ...cms, uniwaytravel_destinations: next });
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
    onChange({ ...cms, uniwaytravel_destinations: next });
    setSelectedIdx(next.length - 1);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    const [removed] = copy.splice(idx, 1);
    copy.splice(target, 0, removed);
    onChange({ ...cms, uniwaytravel_destinations: copy });
    setSelectedIdx(target);
  };

  const deleteItem = (idx: number) => {
    if (items.length <= 1) return;
    const next = items.filter((_, i) => i !== idx);
    onChange({ ...cms, uniwaytravel_destinations: next });
    setSelectedIdx(Math.max(0, idx - 1));
  };

  return (
    <AdminCard
      title={`Destinations (${items.length})`}
      subtitle="Controls both the Home slide-over cards and /destinations/ cards & menu links"
      action={
        <Button type="button" size="sm" onClick={addDestination}>
          <Plus className="size-4" /> Add Destination
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_1fr]">
        <div className="flex flex-col gap-1.5">
          {items.map((d, idx) => (
            <div
              key={`${d.id}-${idx}`}
              className={`flex items-center gap-1.5 rounded-xl border px-3 py-2 transition-colors ${
                idx === selectedIdx
                  ? "border-teal-400/55 bg-teal-500/12"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
              }`}
            >
              <button
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="flex-1 text-left"
              >
                <div className="text-sm font-medium text-white">{d.name}</div>
                <div className="flex items-center gap-1.5 pt-0.5 text-[11px] text-muted-foreground">
                  <span className={d.published === false ? "text-red-300" : "text-teal-300"}>
                    {d.published === false ? "Hidden" : "Published"}
                  </span>
                  {d.showOnHome !== false && <span>• Home</span>}
                </div>
              </button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Move up"
                onClick={() => moveItem(idx, -1)}
              >
                <ArrowUp className="size-3.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Move down"
                onClick={() => moveItem(idx, 1)}
              >
                <ArrowDown className="size-3.5" />
              </Button>
            </div>
          ))}
        </div>

        {active && (
          <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-background/65 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <strong className="text-base text-primary">Editing: {active.name}</strong>
                <Badge variant={active.published === false ? "destructive" : "accent"}>
                  {active.published === false ? "Hidden" : "Live"}
                </Badge>
              </div>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => deleteItem(selectedIdx)}
                disabled={items.length <= 1}
              >
                <Trash2 className="size-3.5" /> Delete
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Destination ID / Slug">
                <Input
                  value={active.id}
                  onChange={(e) =>
                    updateAt(selectedIdx, {
                      id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
                    })
                  }
                />
              </Field>
              <Field label="Display Name">
                <Input
                  value={active.name}
                  onChange={(e) => updateAt(selectedIdx, { name: e.target.value })}
                />
              </Field>
              <Field label="Region">
                <Input
                  value={active.region}
                  onChange={(e) => updateAt(selectedIdx, { region: e.target.value })}
                />
              </Field>
              <Field label="Best Time">
                <Input
                  value={active.bestTime}
                  onChange={(e) => updateAt(selectedIdx, { bestTime: e.target.value })}
                />
              </Field>
              <Field label="Duration Label">
                <Input
                  value={active.idealDuration}
                  onChange={(e) =>
                    updateAt(selectedIdx, { idealDuration: e.target.value })
                  }
                />
              </Field>
              <Field label="Rate Policy Badge">
                <Input
                  value={active.rateNote}
                  onChange={(e) => updateAt(selectedIdx, { rateNote: e.target.value })}
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
              <Input
                value={active.headline || ""}
                onChange={(e) => updateAt(selectedIdx, { headline: e.target.value })}
              />
            </Field>
            <Field label="Destination Tagline">
              <Input
                value={active.tagline}
                onChange={(e) => updateAt(selectedIdx, { tagline: e.target.value })}
              />
            </Field>
            <Field label="Full Description">
              <Textarea
                value={active.description}
                onChange={(e) => updateAt(selectedIdx, { description: e.target.value })}
                className="min-h-[95px]"
              />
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
  const packages = cms.uniwaytravel_packages;
  const active = packages[selectedIdx] || packages[0];

  const updateAt = (idx: number, patch: Partial<PackageItem>) => {
    const next = packages.map((p, i) => (i === idx ? { ...p, ...patch } : p));
    onChange({ ...cms, uniwaytravel_packages: next });
  };

  const addPackage = () => {
    const slug = `custom-package-${Date.now().toString(36)}`;
    const newPkg: PackageItem = {
      id: slug,
      destinationId: cms.uniwaytravel_destinations[0]?.id || "thailand",
      title: "New Custom Tour Package",
      subtitle: "Private & Group Customisable Circuit",
      badge: "Custom Dates & Group Size",
      duration: "Flexible Duration & Travel Dates",
      rateNote: "Live Seasonal Quote on Request",
      route: "Arrival Hub • Main Sightseeing • Departure Hub",
      transport: "Private AC Vehicle / Coach (As Needed)",
      image: "/images/destinations/thailand.webp",
      published: true,
      hotels: [
        { name: "Selected Partner Resort", stars: "4 Star", city: "Main City", room: "Deluxe Room" },
      ],
      itinerary: [
        {
          day: "STAGE 01",
          title: "Arrival & City Welcome",
          route: "Airport → Hotel",
          details: "Warm welcome transfer and evening leisure.",
        },
      ],
      inclusions: ["100% Customisable Hotels, Travel Dates & Number of Days"],
    };
    const next = [...packages, newPkg];
    onChange({ ...cms, uniwaytravel_packages: next });
    setSelectedIdx(next.length - 1);
  };

  const deletePackage = (idx: number) => {
    if (packages.length <= 1) return;
    const next = packages.filter((_, i) => i !== idx);
    onChange({ ...cms, uniwaytravel_packages: next });
    setSelectedIdx(Math.max(0, idx - 1));
  };

  const updateStage = (sIdx: number, patch: Partial<PackageStage>) => {
    if (!active) return;
    const nextStages = active.itinerary.map((st, i) =>
      i === sIdx ? { ...st, ...patch } : st
    );
    updateAt(selectedIdx, { itinerary: nextStages });
  };

  const updateHotel = (hIdx: number, patch: Partial<PackageHotel>) => {
    if (!active) return;
    const nextHotels = active.hotels.map((h, i) =>
      i === hIdx ? { ...h, ...patch } : h
    );
    updateAt(selectedIdx, { hotels: nextHotels });
  };

  return (
    <AdminCard
      title={`Tour Packages & Itineraries (${packages.length})`}
      subtitle="Published packages immediately get live dedicated pages at /packages/[slug]/"
      action={
        <Button type="button" size="sm" onClick={addPackage}>
          <Plus className="size-4" /> Add Package
        </Button>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[270px_1fr]">
        <div className="flex flex-col gap-1.5">
          {packages.map((p, idx) => (
            <button
              key={`${p.id}-${idx}`}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                idx === selectedIdx
                  ? "border-teal-400/55 bg-teal-500/12"
                  : "border-white/10 bg-white/[0.03] hover:border-white/20"
              }`}
            >
              <div className="text-sm font-medium text-white">{p.title}</div>
              <div
                className={`mt-0.5 text-[11px] ${
                  p.published === false ? "text-red-300" : "text-teal-300"
                }`}
              >
                /packages/{p.id}/ • {p.published === false ? "Hidden" : "Live"}
              </div>
            </button>
          ))}
        </div>

        {active && (
          <div className="flex flex-col gap-4 rounded-xl border border-white/10 bg-background/65 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong className="text-base text-primary">Editing: {active.title}</strong>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                onClick={() => deletePackage(selectedIdx)}
                disabled={packages.length <= 1}
              >
                <Trash2 className="size-3.5" /> Delete
              </Button>
            </div>

            <ToggleSwitch
              label="Published & Live"
              description="Uncheck to hide package from /destinations/ and return 404 on /packages/[id]"
              checked={active.published !== false}
              onChange={(val) => updateAt(selectedIdx, { published: val })}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Package URL Slug">
                <Input
                  value={active.id}
                  onChange={(e) =>
                    updateAt(selectedIdx, {
                      id: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
                    })
                  }
                />
              </Field>
              <Field label="Linked Destination">
                <Select
                  value={active.destinationId}
                  onValueChange={(val) => updateAt(selectedIdx, { destinationId: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cms.uniwaytravel_destinations.map((d) => (
                      <SelectItem key={d.id} value={d.id}>
                        {d.name} ({d.id})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
              <Field label="Package Title">
                <Input
                  value={active.title}
                  onChange={(e) => updateAt(selectedIdx, { title: e.target.value })}
                />
              </Field>
              <Field label="Subtitle">
                <Input
                  value={active.subtitle}
                  onChange={(e) => updateAt(selectedIdx, { subtitle: e.target.value })}
                />
              </Field>
              <Field label="Badge Label">
                <Input
                  value={active.badge}
                  onChange={(e) => updateAt(selectedIdx, { badge: e.target.value })}
                />
              </Field>
              <Field label="Duration Note">
                <Input
                  value={active.duration}
                  onChange={(e) => updateAt(selectedIdx, { duration: e.target.value })}
                />
              </Field>
              <Field label="Rate Policy Text">
                <Input
                  value={active.rateNote}
                  onChange={(e) => updateAt(selectedIdx, { rateNote: e.target.value })}
                />
              </Field>
              <Field label="Transport Summary">
                <Input
                  value={active.transport}
                  onChange={(e) => updateAt(selectedIdx, { transport: e.target.value })}
                />
              </Field>
            </div>

            <Field label="Route Covered">
              <Input
                value={active.route}
                onChange={(e) => updateAt(selectedIdx, { route: e.target.value })}
              />
            </Field>

            <ImagePickerField
              label="Package Cover Image"
              value={active.image}
              onChange={(url) => updateAt(selectedIdx, { image: url })}
              mediaList={mediaList}
              onMediaUploaded={onMediaUploaded}
            />

            {/* Hotels */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <Label className="text-primary">Curated Stays ({active.hotels.length})</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    updateAt(selectedIdx, {
                      hotels: [
                        ...active.hotels,
                        { name: "Resort / Hotel", stars: "4 Star", city: "", room: "Deluxe" },
                      ],
                    })
                  }
                  className="h-7 border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
                >
                  <Plus className="size-3.5" /> Add Hotel
                </Button>
              </div>
              {active.hotels.map((h, hIdx) => (
                <div
                  key={hIdx}
                  className="grid grid-cols-1 gap-2 md:grid-cols-[1.4fr_0.8fr_1fr_1fr_auto]"
                >
                  <Input
                    placeholder="Hotel Name"
                    value={h.name}
                    onChange={(e) => updateHotel(hIdx, { name: e.target.value })}
                  />
                  <Input
                    placeholder="Stars"
                    value={h.stars}
                    onChange={(e) => updateHotel(hIdx, { stars: e.target.value })}
                  />
                  <Input
                    placeholder="City"
                    value={h.city}
                    onChange={(e) => updateHotel(hIdx, { city: e.target.value })}
                  />
                  <Input
                    placeholder="Room Type"
                    value={h.room}
                    onChange={(e) => updateHotel(hIdx, { room: e.target.value })}
                  />
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() =>
                      updateAt(selectedIdx, {
                        hotels: active.hotels.filter((_, i) => i !== hIdx),
                      })
                    }
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Itinerary Stages */}
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-2">
                <Label>Itinerary Stages ({active.itinerary.length})</Label>
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={() =>
                    updateAt(selectedIdx, {
                      itinerary: [
                        ...active.itinerary,
                        {
                          day: `STAGE 0${active.itinerary.length + 1}`,
                          title: "New Stage",
                          route: "",
                          details: "",
                        },
                      ],
                    })
                  }
                  className="h-7"
                >
                  <Plus className="size-3.5" /> Add Stage
                </Button>
              </div>
              {active.itinerary.map((st, sIdx) => (
                <div
                  key={sIdx}
                  className="flex flex-col gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3"
                >
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-[120px_1fr_1fr_auto]">
                    <Input
                      placeholder="STAGE 01"
                      value={st.day}
                      onChange={(e) => updateStage(sIdx, { day: e.target.value })}
                    />
                    <Input
                      placeholder="Stage Title"
                      value={st.title}
                      onChange={(e) => updateStage(sIdx, { title: e.target.value })}
                    />
                    <Input
                      placeholder="Route"
                      value={st.route}
                      onChange={(e) => updateStage(sIdx, { route: e.target.value })}
                    />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() =>
                        updateAt(selectedIdx, {
                          itinerary: active.itinerary.filter((_, i) => i !== sIdx),
                        })
                      }
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                  <Textarea
                    placeholder="Detailed activities & transfers..."
                    value={st.details}
                    onChange={(e) => updateStage(sIdx, { details: e.target.value })}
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

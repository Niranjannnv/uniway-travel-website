"use client";

import React, { useRef, useState } from "react";
import {
  Film,
  Image as ImageIcon,
  Loader2,
  Plus,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function AdminCard({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="border-white/12 bg-card/85 shadow-xl">
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-xl text-white">{title}</CardTitle>
          {subtitle && <CardDescription>{subtitle}</CardDescription>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </CardHeader>
      <CardContent className="flex flex-col gap-4">{children}</CardContent>
    </Card>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex w-full flex-col gap-1.5">
      <Label>{label}</Label>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}

export function ToggleSwitch({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <div className="space-y-0.5">
        <div className="text-sm font-medium text-foreground">{label}</div>
        {description && (
          <div className="text-xs text-muted-foreground">{description}</div>
        )}
      </div>
      <Switch checked={checked} onCheckedChange={onChange} aria-label={label} />
    </div>
  );
}

export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = "Add item...",
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <Label>{label}</Label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onChange([...items, ""])}
          className="h-7 border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 hover:text-primary"
        >
          <Plus className="size-3.5" /> Add
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <Input
              type="text"
              value={item}
              placeholder={placeholder}
              onChange={(e) => {
                const copy = [...items];
                copy[idx] = e.target.value;
                onChange(copy);
              }}
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              aria-label="Remove item"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
            >
              <Trash2 className="size-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

type MediaKind = "image" | "video";

function MediaPickerField({
  kind,
  label,
  value,
  onChange,
  mediaList,
  onMediaUploaded,
}: {
  kind: MediaKind;
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  mediaList: string[];
  onMediaUploaded: (url: string) => void;
}) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

  const isVideo = kind === "video";
  const accept = isVideo
    ? "video/mp4,video/webm"
    : "image/jpeg,image/png,image/webp";
  const placeholder = isVideo ? "/videos/..." : "/images/...";
  const prefix = isVideo ? "/videos/" : "/images/";

  const filteredList = search.trim()
    ? mediaList.filter((u) =>
        u.toLowerCase().includes(search.trim().toLowerCase())
      )
    : mediaList;

  const handleUpload = async (file: File) => {
    setErr("");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload/", { method: "POST", body: fd });
      const json = (await res.json()) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };
      if (!res.ok || !json.ok || !json.url) {
        setErr(json.error || "Upload failed");
        return;
      }
      onMediaUploaded(json.url);
      onChange(json.url);
    } catch {
      setErr("Network upload error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <Label>{label}</Label>
      <div className="flex flex-wrap items-center gap-2">
        {value &&
          (isVideo ? (
            <video
              src={value}
              muted
              playsInline
              className="h-10 w-16 shrink-0 rounded-lg border border-white/20 bg-black object-cover"
            />
          ) : (
            <img
              src={value}
              alt="Preview"
              className="h-10 w-16 shrink-0 rounded-lg border border-white/20 object-cover"
            />
          ))}
        <Input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="min-w-[180px] flex-1"
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            setSearch("");
            setPickerOpen(true);
          }}
        >
          {isVideo ? (
            <Film className="size-4" />
          ) : (
            <ImageIcon className="size-4" />
          )}{" "}
          Library
        </Button>
        <Button
          type="button"
          variant="accent"
          size="sm"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
        >
          {uploading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Upload className="size-4" />
          )}
          {uploading ? "Uploading..." : "Upload"}
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleUpload(f);
            e.target.value = "";
          }}
        />
      </div>
      {err && <span className="text-xs text-red-300">{err}</span>}

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {isVideo ? "Select Video Asset" : "Select Image Asset"} (
              {filteredList.length})
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Filter ${isVideo ? "videos" : "images"} by filename...`}
                className="pl-9"
              />
            </div>
            <Button
              type="button"
              variant="accent"
              size="sm"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
            >
              {uploading ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Upload className="size-4" />
              )}
              Upload New
            </Button>
          </div>

          {filteredList.length === 0 ? (
            <div className="rounded-xl border border-dashed border-white/15 bg-background/40 px-4 py-8 text-center text-sm text-muted-foreground">
              {mediaList.length === 0
                ? `No ${isVideo ? "videos" : "images"} found yet. Click "Upload New" to add one.`
                : "No assets match your search."}
            </div>
          ) : (
            <div className="grid max-h-[55vh] grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
              {filteredList.map((assetUrl) => (
                <button
                  key={assetUrl}
                  type="button"
                  onClick={() => {
                    onChange(assetUrl);
                    setPickerOpen(false);
                  }}
                  className={`overflow-hidden rounded-xl border bg-background text-left transition-all ${
                    value === assetUrl
                      ? "border-2 border-teal-400 ring-2 ring-teal-400/30"
                      : "border-white/12 hover:border-white/30"
                  }`}
                >
                  {isVideo ? (
                    <video
                      src={assetUrl}
                      muted
                      playsInline
                      preload="metadata"
                      className="h-24 w-full bg-black object-cover"
                    />
                  ) : (
                    <img
                      src={assetUrl}
                      alt={assetUrl}
                      className="h-24 w-full object-cover"
                    />
                  )}
                  <div className="truncate px-2 py-1.5 text-[11px] text-muted-foreground">
                    {assetUrl.replace(prefix, "")}
                  </div>
                </button>
              ))}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function ImagePickerField({
  label,
  value,
  onChange,
  mediaList,
  onMediaUploaded,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  mediaList: string[];
  onMediaUploaded: (url: string) => void;
}) {
  return (
    <MediaPickerField
      kind="image"
      label={label}
      value={value}
      onChange={onChange}
      mediaList={mediaList}
      onMediaUploaded={onMediaUploaded}
    />
  );
}

export function VideoPickerField({
  label,
  value,
  onChange,
  videoList,
  onVideoUploaded,
}: {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  videoList: string[];
  onVideoUploaded: (url: string) => void;
}) {
  return (
    <MediaPickerField
      kind="video"
      label={label}
      value={value}
      onChange={onChange}
      mediaList={videoList}
      onMediaUploaded={onVideoUploaded}
    />
  );
}

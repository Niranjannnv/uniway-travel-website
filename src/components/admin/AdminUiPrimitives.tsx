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
      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {value &&
            (isVideo ? (
              <video
                src={value}
                muted
                playsInline
                className="h-10 w-16 shrink-0 rounded-lg border border-slate-300 bg-black object-cover"
              />
            ) : (
              <img
                src={value}
                alt="Preview"
                className="h-10 w-16 shrink-0 rounded-lg border border-slate-300 bg-slate-100 object-cover"
              />
            ))}
          <Input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="min-w-0 flex-1"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none"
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
            className="flex-1 sm:flex-none"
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
        </div>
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
      {err && <span className="text-xs text-red-600">{err}</span>}

      <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
        <DialogContent className="admin-light-theme max-w-3xl border-slate-200 bg-white p-4 text-slate-900 sm:p-6">
          <DialogHeader>
            <DialogTitle className="text-slate-900">
              {isVideo ? "Select Video Asset" : "Select Image Asset"} (
              {filteredList.length})
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[180px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={`Filter ${isVideo ? "videos" : "images"} by filename...`}
                className="border-slate-300 bg-white pl-9 text-slate-900"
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
            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              {mediaList.length === 0
                ? `No ${isVideo ? "videos" : "images"} found yet. Click "Upload New" to add one.`
                : "No assets match your search."}
            </div>
          ) : (
            <div className="grid max-h-[58vh] auto-rows-max grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3 md:grid-cols-4">
              {filteredList.map((assetUrl) => (
                <button
                  key={assetUrl}
                  type="button"
                  onClick={() => {
                    onChange(assetUrl);
                    setPickerOpen(false);
                  }}
                  className={`flex flex-col overflow-hidden rounded-xl border bg-white text-left shadow-xs transition-all ${
                    value === assetUrl
                      ? "border-2 border-teal-600 ring-2 ring-teal-500/25"
                      : "border-slate-200 hover:border-slate-400"
                  }`}
                >
                  <div className="h-24 w-full shrink-0 overflow-hidden bg-slate-100">
                    {isVideo ? (
                      <video
                        src={assetUrl}
                        muted
                        playsInline
                        preload="metadata"
                        className="block h-full w-full bg-black object-cover"
                      />
                    ) : (
                      <img
                        src={assetUrl}
                        alt=""
                        loading="lazy"
                        className="block h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div
                    className="w-full truncate border-t border-slate-100 px-2.5 py-2 text-[11px] font-medium text-slate-700"
                    title={assetUrl}
                  >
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

"use client";

import React, { useRef, useState } from "react";
import { Image as ImageIcon, Loader2, Plus, Trash2, Upload, X } from "lucide-react";

export const adminInputStyle: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "10px 13px",
  borderRadius: "10px",
  backgroundColor: "rgba(255, 255, 255, 0.04)",
  border: "1px solid rgba(255, 255, 255, 0.14)",
  color: "#F7F5EF",
  fontSize: "0.86rem",
  outline: "none",
  fontFamily: "var(--font-sans)",
};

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
    <div
      style={{
        borderRadius: "18px",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        background: "linear-gradient(145deg, rgba(16, 26, 42, 0.72), rgba(8, 13, 22, 0.92))",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", flexWrap: "wrap" }}>
        <div>
          <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", color: "#F7F5EF", margin: 0 }}>
            {title}
          </h3>
          {subtitle && (
            <p style={{ fontSize: "0.8rem", color: "rgba(247, 245, 239, 0.62)", margin: "4px 0 0 0" }}>
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </div>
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
    <label style={{ display: "flex", flexDirection: "column", gap: "6px", width: "100%" }}>
      <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
        {label}
      </span>
      {children}
      {hint && <span style={{ fontSize: "0.74rem", color: "rgba(247, 245, 239, 0.54)" }}>{hint}</span>}
    </label>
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
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "14px",
        padding: "12px 14px",
        borderRadius: "12px",
        backgroundColor: "rgba(255, 255, 255, 0.03)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div>
        <div style={{ fontSize: "0.86rem", fontWeight: 600, color: "#F7F5EF" }}>{label}</div>
        {description && (
          <div style={{ fontSize: "0.75rem", color: "rgba(247, 245, 239, 0.6)", marginTop: "2px" }}>
            {description}
          </div>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: "46px",
          height: "26px",
          borderRadius: "100px",
          border: "1px solid rgba(255,255,255,0.22)",
          backgroundColor: checked ? "#14B8A6" : "rgba(255, 255, 255, 0.12)",
          position: "relative",
          flexShrink: 0,
          transition: "background-color 0.2s ease",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: "2px",
            left: checked ? "22px" : "2px",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "#FFFFFF",
            transition: "left 0.2s ease",
          }}
        />
      </button>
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
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
          {label}
        </span>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "0.74rem",
            color: "#F3D98B",
            background: "rgba(243, 217, 139, 0.1)",
            border: "1px solid rgba(243, 217, 139, 0.35)",
            borderRadius: "8px",
            padding: "4px 10px",
          }}
        >
          <Plus size={13} /> Add
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <input
            type="text"
            value={item}
            placeholder={placeholder}
            onChange={(e) => {
              const copy = [...items];
              copy[idx] = e.target.value;
              onChange(copy);
            }}
            style={adminInputStyle}
          />
          <button
            type="button"
            aria-label="Remove item"
            onClick={() => onChange(items.filter((_, i) => i !== idx))}
            style={{
              padding: "9px",
              borderRadius: "10px",
              background: "rgba(239, 68, 68, 0.12)",
              border: "1px solid rgba(239, 68, 68, 0.32)",
              color: "#FCA5A5",
              flexShrink: 0,
            }}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ))}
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
  const [pickerOpen, setPickerOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [err, setErr] = useState("");
  const fileRef = useRef<HTMLInputElement | null>(null);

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
      onChange(json.url);
    } catch {
      setErr("Network upload error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <span style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "#5EEAD4" }}>
        {label}
      </span>
      <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
        {value && (
          <img
            src={value}
            alt="Preview"
            style={{ width: "52px", height: "38px", objectFit: "cover", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.2)", flexShrink: 0 }}
          />
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/..."
          style={{ ...adminInputStyle, flex: "1 1 200px" }}
        />
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 12px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.18)",
            color: "#F7F5EF",
            fontSize: "0.78rem",
          }}
        >
          <ImageIcon size={14} /> Library
        </button>
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileRef.current?.click()}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "9px 12px",
            borderRadius: "10px",
            background: "rgba(94, 234, 212, 0.14)",
            border: "1px solid rgba(94, 234, 212, 0.4)",
            color: "#5EEAD4",
            fontSize: "0.78rem",
          }}
        >
          {uploading ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
          Upload
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          style={{ display: "none" }}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleUpload(f);
            e.target.value = "";
          }}
        />
      </div>
      {err && <span style={{ fontSize: "0.74rem", color: "#FCA5A5" }}>{err}</span>}

      {pickerOpen && (
        <div
          onClick={() => setPickerOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(4, 7, 13, 0.82)",
            backdropFilter: "blur(8px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "780px",
              maxHeight: "82vh",
              overflowY: "auto",
              borderRadius: "20px",
              background: "#0B121F",
              border: "1px solid rgba(255,255,255,0.18)",
              padding: "20px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
              <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.2rem", color: "#F7F5EF", margin: 0 }}>
                Select Media Asset
              </h4>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                style={{ background: "none", border: "none", color: "#F7F5EF" }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(135px, 1fr))", gap: "10px" }}>
              {mediaList.map((imgUrl) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => {
                    onChange(imgUrl);
                    setPickerOpen(false);
                  }}
                  style={{
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: value === imgUrl ? "2px solid #5EEAD4" : "1px solid rgba(255,255,255,0.12)",
                    background: "#070B12",
                    padding: 0,
                    textAlign: "left",
                  }}
                >
                  <img src={imgUrl} alt={imgUrl} style={{ width: "100%", height: "90px", objectFit: "cover", display: "block" }} />
                  <div style={{ padding: "5px 6px", fontSize: "0.65rem", color: "rgba(247,245,239,0.72)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {imgUrl.replace("/images/", "")}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

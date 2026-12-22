"use client";

import React, { useState } from "react";
import { Download, MessageCircle, Search, Trash2 } from "lucide-react";
import { CustomerEnquiry } from "@/lib/site-schema";
import { AdminCard, adminInputStyle } from "@/components/admin/AdminUiPrimitives";

const STATUS_BADGE: Record<CustomerEnquiry["status"], { label: string; color: string; bg: string }> = {
  new: { label: "New", color: "#5EEAD4", bg: "rgba(94, 234, 212, 0.16)" },
  contacted: { label: "Contacted", color: "#F3D98B", bg: "rgba(243, 217, 139, 0.16)" },
  quoted: { label: "Quoted", color: "#93C5FD", bg: "rgba(147, 197, 253, 0.16)" },
  archived: { label: "Archived", color: "rgba(247, 245, 239, 0.55)", bg: "rgba(255, 255, 255, 0.08)" },
};

export function AdminEnquiriesPanel({
  enquiries,
  onUpdate,
  onDelete,
}: {
  enquiries: CustomerEnquiry[];
  onUpdate: (id: string, patch: { status?: CustomerEnquiry["status"]; adminNotes?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [filter, setFilter] = useState<"all" | CustomerEnquiry["status"]>("all");
  const [query, setQuery] = useState("");

  const filtered = enquiries.filter((e) => {
    if (filter !== "all" && e.status !== filter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      e.fullName.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.phoneNumber.toLowerCase().includes(q) ||
      e.message.toLowerCase().includes(q)
    );
  });

  const exportCsv = () => {
    const header = ["ID", "Date", "Source", "Status", "Name", "Email", "Phone", "City/Type", "Message", "Admin Notes"];
    const rows = enquiries.map((e) => [
      e.id,
      e.createdAt,
      e.source,
      e.status,
      e.fullName,
      e.email,
      e.phoneNumber,
      e.cityOrType || "",
      e.message.replace(/\r?\n/g, " "),
      e.adminNotes.replace(/\r?\n/g, " "),
    ]);
    const csv = [header, ...rows]
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `uniway-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminCard
      title={`Customer Enquiries (${enquiries.length})`}
      subtitle="Submissions from Contact & Dubai/UAE holiday forms"
      action={
        <button
          type="button"
          onClick={exportCsv}
          disabled={enquiries.length === 0}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 14px",
            borderRadius: "10px",
            background: "rgba(94, 234, 212, 0.14)",
            border: "1px solid rgba(94, 234, 212, 0.35)",
            color: "#5EEAD4",
            fontSize: "0.78rem",
          }}
        >
          <Download size={14} /> Export CSV
        </button>
      }
    >
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 220px" }}>
          <Search size={14} style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "rgba(247,245,239,0.45)" }} />
          <input
            type="text"
            placeholder="Search name, phone, destination..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ ...adminInputStyle, paddingLeft: "34px" }}
          />
        </div>
        {(["all", "new", "contacted", "quoted", "archived"] as const).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            style={{
              padding: "7px 14px",
              borderRadius: "100px",
              border: filter === st ? "1px solid #5EEAD4" : "1px solid rgba(255,255,255,0.14)",
              background: filter === st ? "rgba(94, 234, 212, 0.18)" : "rgba(255,255,255,0.04)",
              color: "#F7F5EF",
              fontSize: "0.76rem",
              textTransform: "capitalize",
            }}
          >
            {st}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div style={{ padding: "32px 16px", textAlign: "center", color: "rgba(247, 245, 239, 0.58)", fontSize: "0.88rem" }}>
          No enquiries match your current filter.
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {filtered.map((item) => {
            const st = STATUS_BADGE[item.status] || STATUS_BADGE.new;
            const phoneDigits = item.phoneNumber.replace(/\D/g, "");
            return (
              <div
                key={item.id}
                style={{
                  borderRadius: "14px",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  backgroundColor: "rgba(7, 11, 18, 0.65)",
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "10px" }}>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <strong style={{ fontSize: "1rem", color: "#FFFFFF" }}>{item.fullName}</strong>
                      <span style={{ fontSize: "0.68rem", padding: "3px 9px", borderRadius: "100px", color: st.color, background: st.bg, fontWeight: 600 }}>
                        {st.label}
                      </span>
                      <span style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "rgba(247,245,239,0.55)" }}>
                        {item.source.toUpperCase()} • {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "rgba(247, 245, 239, 0.78)", marginTop: "4px" }}>
                      {item.phoneNumber} • {item.email}
                      {item.cityOrType ? ` • ${item.cityOrType}` : ""}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
                    {phoneDigits.length >= 7 && (
                      <a
                        href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(`Hello ${item.fullName}, thank you for contacting Uniway Travel! Regarding your enquiry:`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "5px",
                          padding: "6px 11px",
                          borderRadius: "8px",
                          background: "rgba(37, 211, 102, 0.16)",
                          border: "1px solid rgba(37, 211, 102, 0.4)",
                          color: "#86EFAC",
                          fontSize: "0.75rem",
                          textDecoration: "none",
                        }}
                      >
                        <MessageCircle size={13} /> Reply WA
                      </a>
                    )}
                    <select
                      value={item.status}
                      onChange={(e) => onUpdate(item.id, { status: e.target.value as CustomerEnquiry["status"] })}
                      style={{ ...adminInputStyle, width: "auto", padding: "6px 10px", fontSize: "0.76rem" }}
                    >
                      <option value="new" style={{ background: "#0B121F" }}>New</option>
                      <option value="contacted" style={{ background: "#0B121F" }}>Contacted</option>
                      <option value="quoted" style={{ background: "#0B121F" }}>Quoted</option>
                      <option value="archived" style={{ background: "#0B121F" }}>Archived</option>
                    </select>
                    <button
                      type="button"
                      aria-label="Delete enquiry"
                      onClick={() => onDelete(item.id)}
                      style={{
                        padding: "7px",
                        borderRadius: "8px",
                        background: "rgba(239, 68, 68, 0.14)",
                        border: "1px solid rgba(239, 68, 68, 0.35)",
                        color: "#FCA5A5",
                      }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: "0.86rem", lineHeight: 1.55, color: "rgba(247, 245, 239, 0.88)", padding: "10px 12px", borderRadius: "10px", backgroundColor: "rgba(255,255,255,0.03)" }}>
                  {item.message}
                </p>

                <input
                  type="text"
                  defaultValue={item.adminNotes}
                  placeholder="Internal staff notes (blur to save)..."
                  onBlur={(e) => {
                    if (e.target.value !== item.adminNotes) {
                      onUpdate(item.id, { adminNotes: e.target.value });
                    }
                  }}
                  style={{ ...adminInputStyle, fontSize: "0.78rem", padding: "8px 11px" }}
                />
              </div>
            );
          })}
        </div>
      )}
    </AdminCard>
  );
}

"use client";

import React, { useState } from "react";
import { Download, MessageCircle, Search, Trash2 } from "lucide-react";
import { CustomerEnquiry } from "@/lib/site-schema";
import { AdminCard } from "@/components/admin/AdminUiPrimitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const STATUS_META: Record<
  CustomerEnquiry["status"],
  { label: string; variant: "accent" | "default" | "secondary" | "outline" }
> = {
  new: { label: "New", variant: "accent" },
  contacted: { label: "Contacted", variant: "default" },
  quoted: { label: "Quoted", variant: "secondary" },
  archived: { label: "Archived", variant: "outline" },
};

export function AdminEnquiriesPanel({
  enquiries,
  onUpdate,
  onDelete,
}: {
  enquiries: CustomerEnquiry[];
  onUpdate: (
    id: string,
    patch: { status?: CustomerEnquiry["status"]; adminNotes?: string }
  ) => Promise<void>;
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
    const header = [
      "ID",
      "Date",
      "Source",
      "Status",
      "Name",
      "Email",
      "Phone",
      "City/Type",
      "Message",
      "Admin Notes",
    ];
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
        <Button
          type="button"
          variant="accent"
          size="sm"
          onClick={exportCsv}
          disabled={enquiries.length === 0}
        >
          <Download className="size-4" /> Export CSV
        </Button>
      }
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search name, phone, destination..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["all", "new", "contacted", "quoted", "archived"] as const).map((st) => (
            <Button
              key={st}
              type="button"
              size="sm"
              variant={filter === st ? "accent" : "outline"}
              onClick={() => setFilter(st)}
              className="rounded-full capitalize"
            >
              {st}
            </Button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-white/10 py-10 text-center text-sm text-muted-foreground">
          No enquiries match your current filter.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((item) => {
            const st = STATUS_META[item.status] || STATUS_META.new;
            const phoneDigits = item.phoneNumber.replace(/\D/g, "");
            return (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-xl border border-white/10 bg-background/70 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <strong className="text-base text-white">{item.fullName}</strong>
                      <Badge variant={st.variant}>{st.label}</Badge>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {item.source.toUpperCase()} • {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-1 text-xs text-foreground/80">
                      {item.phoneNumber} • {item.email}
                      {item.cityOrType ? ` • ${item.cityOrType}` : ""}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {phoneDigits.length >= 7 && (
                      <Button
                        size="sm"
                        variant="outline"
                        asChild
                        className="border-emerald-400/40 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 hover:text-emerald-200"
                      >
                        <a
                          href={`https://wa.me/${phoneDigits}?text=${encodeURIComponent(
                            `Hello ${item.fullName}, thank you for contacting Uniway Travel! Regarding your enquiry:`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <MessageCircle className="size-3.5" /> Reply WA
                        </a>
                      </Button>
                    )}

                    <Select
                      value={item.status}
                      onValueChange={(val) =>
                        onUpdate(item.id, { status: val as CustomerEnquiry["status"] })
                      }
                    >
                      <SelectTrigger className="h-8 w-[125px] text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">New</SelectItem>
                        <SelectItem value="contacted">Contacted</SelectItem>
                        <SelectItem value="quoted">Quoted</SelectItem>
                        <SelectItem value="archived">Archived</SelectItem>
                      </SelectContent>
                    </Select>

                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      aria-label="Delete enquiry"
                      onClick={() => onDelete(item.id)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>

                <p className="rounded-lg bg-white/[0.03] px-3 py-2.5 text-sm leading-relaxed text-foreground/90">
                  {item.message}
                </p>

                <Input
                  type="text"
                  defaultValue={item.adminNotes}
                  placeholder="Internal staff notes (blur to save)..."
                  onBlur={(e) => {
                    if (e.target.value !== item.adminNotes) {
                      onUpdate(item.id, { adminNotes: e.target.value });
                    }
                  }}
                  className="h-8 text-xs"
                />
              </div>
            );
          })}
        </div>
      )}
    </AdminCard>
  );
}

"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Compass,
  ExternalLink,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Package,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  Star,
} from "lucide-react";
import { CustomerEnquiry, SiteCmsData } from "@/lib/site-schema";
import { AdminLoginGate } from "@/components/admin/AdminLoginGate";
import { AdminCard } from "@/components/admin/AdminUiPrimitives";
import { AdminEnquiriesPanel } from "@/components/admin/AdminEnquiriesPanel";
import {
  DestinationsEditor,
  PackagesEditor,
} from "@/components/admin/AdminDestinationsPackages";
import {
  AboutContactEditor,
  AdminSecurityPanel,
  HomePageEditor,
  MediaLibraryPanel,
  SeoAndBackupPanel,
  SiteSettingsEditor,
  TestimonialsEditor,
} from "@/components/admin/AdminContentEditors";

type AdminTab =
  | "overview"
  | "enquiries"
  | "settings"
  | "home"
  | "destinations"
  | "packages"
  | "about-contact"
  | "testimonials"
  | "media"
  | "seo"
  | "security";

const TABS: { id: AdminTab; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "settings", label: "Site & Contact", icon: Settings },
  { id: "home", label: "Home Page", icon: Globe },
  { id: "destinations", label: "Destinations", icon: Compass },
  { id: "packages", label: "Packages", icon: Package },
  { id: "about-contact", label: "About & FAQs", icon: BookOpen },
  { id: "testimonials", label: "Reviews", icon: Star },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "seo", label: "SEO & Backup", icon: Search },
  { id: "security", label: "Password & Auth", icon: Shield },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");

  const [tab, setTab] = useState<AdminTab>("overview");
  const [cms, setCms] = useState<SiteCmsData | null>(null);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [mediaList, setMediaList] = useState<string[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const showToast = useCallback((ok: boolean, msg: string) => {
    setToast({ ok, msg });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const loadWorkspace = useCallback(async () => {
    setLoadingData(true);
    try {
      const [contentRes, enqRes, mediaRes] = await Promise.all([
        fetch("/api/admin/content/", { cache: "no-store" }),
        fetch("/api/admin/enquiries/", { cache: "no-store" }),
        fetch("/api/admin/upload/", { cache: "no-store" }),
      ]);

      if (contentRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const contentJson = (await contentRes.json()) as { ok?: boolean; data?: SiteCmsData };
      const enqJson = (await enqRes.json()) as { ok?: boolean; enquiries?: CustomerEnquiry[] };
      const mediaJson = (await mediaRes.json()) as { ok?: boolean; images?: string[] };

      if (contentJson.ok && contentJson.data) {
        setCms(contentJson.data);
        setDirty(false);
      }
      if (enqJson.ok && Array.isArray(enqJson.enquiries)) {
        setEnquiries(enqJson.enquiries);
      }
      if (mediaJson.ok && Array.isArray(mediaJson.images)) {
        setMediaList(mediaJson.images);
      }
    } catch {
      showToast(false, "Failed to load admin workspace.");
    } finally {
      setLoadingData(false);
    }
  }, [showToast]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth/", { cache: "no-store" });
        const json = (await res.json()) as { authenticated?: boolean; username?: string };
        if (!active) return;
        if (json.authenticated) {
          setAuthenticated(true);
          setUsername(json.username || "uniway-admin");
        }
      } finally {
        if (active) setAuthChecked(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadWorkspace();
    }
  }, [authenticated, loadWorkspace]);

  const handleSave = async (overrideData?: SiteCmsData) => {
    const payload = overrideData || cms;
    if (!payload) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content/", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const json = (await res.json()) as { ok?: boolean; data?: SiteCmsData; error?: string };
      if (!res.ok || !json.ok || !json.data) {
        showToast(false, json.error || "Failed to publish changes.");
        return;
      }
      setCms(json.data);
      setDirty(false);
      router.refresh();
      showToast(true, "All changes saved and published live across the website.");
    } catch {
      showToast(false, "Network error while saving changes.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth/", { method: "DELETE" });
    setAuthenticated(false);
    setCms(null);
    setEnquiries([]);
  };

  const handleEnquiryUpdate = async (
    id: string,
    patch: { status?: CustomerEnquiry["status"]; adminNotes?: string }
  ) => {
    const res = await fetch("/api/admin/enquiries/", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...patch }),
    });
    const json = (await res.json()) as { ok?: boolean; enquiry?: CustomerEnquiry };
    if (res.ok && json.ok && json.enquiry) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? json.enquiry! : e)));
      showToast(true, "Enquiry updated.");
    } else {
      showToast(false, "Failed to update enquiry.");
    }
  };

  const handleEnquiryDelete = async (id: string) => {
    const res = await fetch(`/api/admin/enquiries/?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((e) => e.id !== id));
      showToast(true, "Enquiry removed.");
    } else {
      showToast(false, "Failed to delete enquiry.");
    }
  };

  const updateCms = (next: SiteCmsData) => {
    setCms(next);
    setDirty(true);
  };

  if (!authChecked) {
    return (
      <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "#070B12", color: "#F7F5EF", gap: "10px" }}>
        <Loader2 size={20} className="animate-spin" style={{ color: "#5EEAD4" }} />
        <span style={{ fontSize: "0.9rem" }}>Verifying admin session...</span>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <AdminLoginGate
        onAuthenticated={(user) => {
          setUsername(user);
          setAuthenticated(true);
        }}
      />
    );
  }

  const newEnqCount = enquiries.filter((e) => e.status === "new").length;
  const activeDestCount = cms ? cms.travinno_destinations.filter((d) => d.published !== false).length : 0;
  const activePkgCount = cms ? cms.travinno_packages.filter((p) => p.published !== false).length : 0;

  return (
    <div style={{ minHeight: "100dvh", backgroundColor: "#070B12", color: "#F7F5EF", paddingBottom: "64px" }}>
      <style>{`
        @media (max-width: 900px) {
          .admin-split-grid,
          .admin-hotel-row,
          .admin-stage-row,
          .admin-3col-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Top Sticky Admin Bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(10, 16, 28, 0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
          padding: "12px 20px",
        }}
      >
        <div style={{ maxWidth: "1320px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #F3D98B, #D4A94B)", color: "#070B12", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
              U
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.15rem", color: "#FFFFFF" }}>
                Uniway CMS &amp; Control Panel
              </div>
              <div style={{ fontSize: "0.72rem", color: "rgba(247,245,239,0.62)", fontFamily: "var(--font-mono)" }}>
                Signed in as {username} {cms?.siteSettings.maintenanceMode ? "• MAINTENANCE MODE ON" : "• LIVE"}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <Link
              href="/"
              target="_blank"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 13px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.05)",
                color: "#F7F5EF",
                fontSize: "0.78rem",
                textDecoration: "none",
              }}
            >
              <ExternalLink size={14} /> View Site
            </Link>

            <button
              type="button"
              onClick={loadWorkspace}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 13px",
                borderRadius: "10px",
                border: "1px solid rgba(255,255,255,0.16)",
                background: "rgba(255,255,255,0.05)",
                color: "#F7F5EF",
                fontSize: "0.78rem",
              }}
            >
              <RefreshCw size={14} /> Reload
            </button>

            <button
              type="button"
              disabled={!cms || saving}
              onClick={() => handleSave()}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 16px",
                borderRadius: "10px",
                border: "none",
                background: dirty
                  ? "linear-gradient(135deg, #F3D98B, #D4A94B)"
                  : "rgba(20, 184, 166, 0.25)",
                color: dirty ? "#070B12" : "#5EEAD4",
                fontWeight: 700,
                fontSize: "0.8rem",
              }}
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              {saving ? "Publishing..." : dirty ? "Save & Publish Live" : "Saved Live"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 13px",
                borderRadius: "10px",
                border: "1px solid rgba(239, 68, 68, 0.35)",
                background: "rgba(239, 68, 68, 0.12)",
                color: "#FCA5A5",
                fontSize: "0.78rem",
              }}
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: "1320px", margin: "20px auto 0", padding: "0 16px", display: "flex", flexDirection: "column", gap: "20px" }}>
        {toast && (
          <div
            role="status"
            style={{
              padding: "11px 16px",
              borderRadius: "12px",
              border: `1px solid ${toast.ok ? "rgba(94,234,212,0.5)" : "rgba(239,68,68,0.5)"}`,
              background: toast.ok ? "rgba(20, 184, 166, 0.16)" : "rgba(239, 68, 68, 0.16)",
              color: toast.ok ? "#5EEAD4" : "#FCA5A5",
              fontSize: "0.84rem",
              fontWeight: 500,
            }}
          >
            {toast.msg}
          </div>
        )}

        {/* Navigation Tabs */}
        <nav
          aria-label="Admin Sections"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            padding: "8px",
            borderRadius: "16px",
            background: "rgba(16, 26, 42, 0.55)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "8px 13px",
                  borderRadius: "10px",
                  border: active ? "1px solid rgba(94, 234, 212, 0.6)" : "1px solid transparent",
                  background: active ? "rgba(94, 234, 212, 0.16)" : "transparent",
                  color: active ? "#FFFFFF" : "rgba(247, 245, 239, 0.72)",
                  fontSize: "0.8rem",
                  fontWeight: active ? 600 : 500,
                }}
              >
                <Icon size={14} />
                <span>{t.label}</span>
                {t.id === "enquiries" && newEnqCount > 0 && (
                  <span style={{ padding: "1px 6px", borderRadius: "100px", background: "#F3D98B", color: "#070B12", fontSize: "0.68rem", fontWeight: 700 }}>
                    {newEnqCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {loadingData || !cms ? (
          <div style={{ padding: "60px 20px", textAlign: "center", color: "rgba(247,245,239,0.7)", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
            <Loader2 size={18} className="animate-spin" style={{ color: "#5EEAD4" }} />
            Loading website configuration...
          </div>
        ) : (
          <>
            {tab === "overview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "14px" }}>
                  <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(16,26,42,0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
                    <div style={{ fontSize: "0.72rem", color: "#5EEAD4", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>Active Destinations</div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.1rem", color: "#FFFFFF", marginTop: "6px" }}>{activeDestCount} / {cms.travinno_destinations.length}</div>
                  </div>
                  <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(16,26,42,0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
                    <div style={{ fontSize: "0.72rem", color: "#F3D98B", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>Live Sample Packages</div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.1rem", color: "#FFFFFF", marginTop: "6px" }}>{activePkgCount} / {cms.travinno_packages.length}</div>
                  </div>
                  <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(16,26,42,0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
                    <div style={{ fontSize: "0.72rem", color: "#5EEAD4", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>New Customer Enquiries</div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.1rem", color: "#FFFFFF", marginTop: "6px" }}>{newEnqCount} ({enquiries.length} total)</div>
                  </div>
                  <div style={{ padding: "18px", borderRadius: "16px", background: "rgba(16,26,42,0.72)", border: "1px solid rgba(255,255,255,0.12)" }}>
                    <div style={{ fontSize: "0.72rem", color: "#F3D98B", fontFamily: "var(--font-mono)", textTransform: "uppercase" }}>Site Visibility</div>
                    <div style={{ fontFamily: "var(--font-heading)", fontSize: "2.1rem", color: cms.siteSettings.maintenanceMode ? "#FCA5A5" : "#5EEAD4", marginTop: "6px" }}>
                      {cms.siteSettings.maintenanceMode ? "Maintenance" : "Public Live"}
                    </div>
                  </div>
                </div>

                <AdminCard
                  title="Everything Editable from Admin"
                  subtitle="Click any section below to edit content, upload photos, toggle visibility, inspect customer leads, or rotate admin credentials"
                >
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px" }}>
                    {TABS.filter((t) => t.id !== "overview").map((t) => {
                      const Icon = t.icon;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTab(t.id)}
                          style={{
                            textAlign: "left",
                            padding: "14px",
                            borderRadius: "12px",
                            border: "1px solid rgba(255,255,255,0.1)",
                            background: "rgba(7,11,18,0.65)",
                            color: "#F7F5EF",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            fontSize: "0.86rem",
                            fontWeight: 500,
                          }}
                        >
                          <span style={{ color: "#5EEAD4" }}><Icon size={16} /></span>
                          <span>Manage {t.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </AdminCard>
              </div>
            )}

            {tab === "enquiries" && (
              <AdminEnquiriesPanel
                enquiries={enquiries}
                onUpdate={handleEnquiryUpdate}
                onDelete={handleEnquiryDelete}
              />
            )}

            {tab === "settings" && <SiteSettingsEditor cms={cms} onChange={updateCms} />}

            {tab === "home" && (
              <HomePageEditor
                cms={cms}
                onChange={updateCms}
                mediaList={mediaList}
                onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
              />
            )}

            {tab === "destinations" && (
              <DestinationsEditor
                cms={cms}
                onChange={updateCms}
                mediaList={mediaList}
                onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
              />
            )}

            {tab === "packages" && (
              <PackagesEditor
                cms={cms}
                onChange={updateCms}
                mediaList={mediaList}
                onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
              />
            )}

            {tab === "about-contact" && (
              <AboutContactEditor
                cms={cms}
                onChange={updateCms}
                mediaList={mediaList}
                onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
              />
            )}

            {tab === "testimonials" && <TestimonialsEditor cms={cms} onChange={updateCms} />}

            {tab === "media" && (
              <MediaLibraryPanel
                mediaList={mediaList}
                onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
              />
            )}

            {tab === "seo" && (
              <SeoAndBackupPanel
                cms={cms}
                onChange={updateCms}
                onSaveImmediate={handleSave}
              />
            )}

            {tab === "security" && <AdminSecurityPanel currentUsername={username} />}
          </>
        )}
      </div>
    </div>
  );
}

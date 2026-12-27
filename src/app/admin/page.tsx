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
  Radio,
  RefreshCw,
  Save,
  Search,
  Settings,
  Shield,
  Star,
  Users,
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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent } from "@/components/ui/tabs";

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

type NavItem = {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

const NAV_GROUPS: { group: string; items: NavItem[] }[] = [
  {
    group: "Dashboard",
    items: [
      { id: "overview", label: "Overview", icon: LayoutDashboard },
      { id: "enquiries", label: "Enquiries", icon: Inbox },
    ],
  },
  {
    group: "Website Pages",
    items: [
      { id: "home", label: "Home & Videos", icon: Globe },
      { id: "destinations", label: "Destinations", icon: Compass },
      { id: "packages", label: "Packages", icon: Package },
      { id: "about-contact", label: "About & FAQs", icon: BookOpen },
      { id: "testimonials", label: "Reviews", icon: Star },
    ],
  },
  {
    group: "Assets & Settings",
    items: [
      { id: "media", label: "Media Library", icon: ImageIcon },
      { id: "settings", label: "Site & Contact", icon: Settings },
      { id: "seo", label: "SEO & Backup", icon: Search },
      { id: "security", label: "Password & Auth", icon: Shield },
    ],
  },
];

const TABS: NavItem[] = NAV_GROUPS.flatMap((g) => g.items);

export default function AdminDashboardPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");

  const [tab, setTab] = useState<AdminTab>("overview");
  const [cms, setCms] = useState<SiteCmsData | null>(null);
  const [enquiries, setEnquiries] = useState<CustomerEnquiry[]>([]);
  const [mediaList, setMediaList] = useState<string[]>([]);
  const [videoList, setVideoList] = useState<string[]>([]);
  const [onlineCount, setOnlineCount] = useState(0);
  const [onlinePages, setOnlinePages] = useState<Record<string, number>>({});
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [lastSync, setLastSync] = useState("");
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
      const [contentRes, enqRes, mediaRes, presenceRes] = await Promise.all([
        fetch("/api/admin/content/", { cache: "no-store" }),
        fetch("/api/admin/enquiries/", { cache: "no-store" }),
        fetch("/api/admin/upload/", { cache: "no-store" }),
        fetch("/api/presence/", { cache: "no-store" }),
      ]);

      if (contentRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const contentJson = (await contentRes.json()) as {
        ok?: boolean;
        data?: SiteCmsData;
      };
      const enqJson = (await enqRes.json()) as {
        ok?: boolean;
        enquiries?: CustomerEnquiry[];
      };
      const mediaJson = (await mediaRes.json()) as {
        ok?: boolean;
        images?: string[];
        videos?: string[];
      };
      const presenceJson = (await presenceRes.json()) as {
        ok?: boolean;
        onlineCount?: number;
        pages?: Record<string, number>;
      };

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
      if (mediaJson.ok && Array.isArray(mediaJson.videos)) {
        setVideoList(mediaJson.videos);
      }
      if (presenceJson.ok && typeof presenceJson.onlineCount === "number") {
        setOnlineCount(presenceJson.onlineCount);
        setOnlinePages(presenceJson.pages || {});
      }
      setLastSync(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    } catch {
      showToast(false, "Failed to load admin workspace.");
    } finally {
      setLoadingData(false);
    }
  }, [showToast]);

  const refreshLive = useCallback(async () => {
    try {
      const requests: Promise<Response>[] = [
        fetch("/api/presence/", { cache: "no-store" }),
        fetch("/api/admin/enquiries/", { cache: "no-store" }),
        fetch("/api/admin/upload/", { cache: "no-store" }),
      ];
      if (!dirty) {
        requests.push(fetch("/api/admin/content/", { cache: "no-store" }));
      }

      const [presenceRes, enqRes, mediaRes, contentRes] = await Promise.all(requests);
      if (presenceRes.status === 401 || enqRes.status === 401) {
        setAuthenticated(false);
        return;
      }

      const [presenceJson, enqJson, mediaJson] = (await Promise.all([
        presenceRes.json(),
        enqRes.json(),
        mediaRes.json(),
      ])) as [
        { ok?: boolean; onlineCount?: number; pages?: Record<string, number> },
        { ok?: boolean; enquiries?: CustomerEnquiry[] },
        { ok?: boolean; images?: string[]; videos?: string[] },
      ];

      if (presenceJson.ok && typeof presenceJson.onlineCount === "number") {
        setOnlineCount(presenceJson.onlineCount);
        setOnlinePages(presenceJson.pages || {});
      }
      if (enqJson.ok && Array.isArray(enqJson.enquiries)) {
        setEnquiries(enqJson.enquiries);
      }
      if (mediaJson.ok && Array.isArray(mediaJson.images)) {
        setMediaList(mediaJson.images);
      }
      if (mediaJson.ok && Array.isArray(mediaJson.videos)) {
        setVideoList(mediaJson.videos);
      }
      if (contentRes && !dirty) {
        const contentJson = (await contentRes.json()) as {
          ok?: boolean;
          data?: SiteCmsData;
        };
        if (contentJson.ok && contentJson.data) {
          setCms(contentJson.data);
        }
      }
      setLastSync(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    } catch {
      // Silent background refresh
    }
  }, [dirty]);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth/", { cache: "no-store" });
        const json = (await res.json()) as {
          authenticated?: boolean;
          username?: string;
        };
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

  useEffect(() => {
    if (!authenticated || !autoRefresh) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        refreshLive();
      }
    }, 15_000);
    return () => window.clearInterval(timer);
  }, [authenticated, autoRefresh, refreshLive]);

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
      const json = (await res.json()) as {
        ok?: boolean;
        data?: SiteCmsData;
        error?: string;
      };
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
    const json = (await res.json()) as {
      ok?: boolean;
      enquiry?: CustomerEnquiry;
    };
    if (res.ok && json.ok && json.enquiry) {
      setEnquiries((prev) => prev.map((e) => (e.id === id ? json.enquiry! : e)));
      showToast(true, "Enquiry updated.");
    } else {
      showToast(false, "Failed to update enquiry.");
    }
  };

  const handleEnquiryDelete = async (id: string) => {
    const res = await fetch(
      `/api/admin/enquiries/?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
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
      <div className="flex min-h-dvh items-center justify-center gap-2.5 bg-background text-foreground">
        <Loader2 className="size-5 animate-spin text-teal-300" />
        <span className="text-sm">Verifying admin session...</span>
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
  const activeDestCount = cms
    ? cms.uniwaytravel_destinations.filter((d) => d.published !== false).length
    : 0;
  const activePkgCount = cms
    ? cms.uniwaytravel_packages.filter((p) => p.published !== false).length
    : 0;

  return (
    <div className="admin-light-theme min-h-dvh overflow-x-hidden bg-slate-50 pb-24 text-slate-900 lg:pb-16">
      {/* Top Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-3 py-2.5 shadow-xs backdrop-blur-xl sm:px-4 sm:py-3">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-xs">
              <img
                src="/images/uniway-emblem.png"
                alt="Uniway"
                className="size-6 object-contain"
              />
            </div>
            <div className="min-w-0">
              <div
                className="truncate text-base font-semibold text-slate-900 sm:text-lg"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Uniway Travel Admin CMS
              </div>
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-slate-500 sm:gap-2 sm:text-[11px]">
                <span className="hidden sm:inline">Signed in as {username}</span>
                <span className="hidden sm:inline">•</span>
                <Badge
                  variant={
                    cms?.siteSettings.maintenanceMode ? "destructive" : "accent"
                  }
                  className="px-2 py-0 text-[10px]"
                >
                  {cms?.siteSettings.maintenanceMode
                    ? "MAINTENANCE"
                    : "LIVE"}
                </Badge>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                  <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                  {onlineCount} Online
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Button
              variant={autoRefresh ? "accent" : "outline"}
              size="sm"
              onClick={() => setAutoRefresh((v) => !v)}
              title={lastSync ? `Last synced at ${lastSync}` : "Auto-refresh every 15s"}
              className="h-8 px-2.5 text-xs"
            >
              <Radio className={`size-3.5 ${autoRefresh ? "animate-pulse" : ""}`} />
              <span className="hidden sm:inline">{autoRefresh ? "Auto 15s" : "Auto Off"}</span>
            </Button>

            <Button variant="outline" size="sm" asChild className="h-8 px-2.5 text-xs">
              <Link href="/" target="_blank" title="View Website">
                <ExternalLink className="size-3.5" />
                <span className="hidden sm:inline">View Site</span>
              </Link>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={loadWorkspace}
              title="Reload"
              className="h-8 px-2.5 text-xs"
            >
              <RefreshCw className="size-3.5" />
              <span className="hidden sm:inline">Reload</span>
            </Button>

            <Button
              size="sm"
              variant={dirty ? "default" : "accent"}
              disabled={!cms || saving}
              onClick={() => handleSave()}
              className="h-8 px-3 text-xs"
            >
              {saving ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Save className="size-3.5" />
              )}
              <span className="sm:hidden">{saving ? "..." : dirty ? "Publish" : "Saved"}</span>
              <span className="hidden sm:inline">
                {saving
                  ? "Publishing..."
                  : dirty
                  ? "Save & Publish Live"
                  : "Saved Live"}
              </span>
            </Button>

            <Button
              variant="destructive"
              size="sm"
              onClick={handleLogout}
              title="Sign Out"
              className="h-8 px-2.5 text-xs"
            >
              <LogOut className="size-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-4 flex max-w-7xl flex-col gap-4 px-3 sm:mt-5 sm:gap-5 sm:px-4">
        {toast && (
          <Alert variant={toast.ok ? "success" : "destructive"}>
            <AlertDescription>{toast.msg}</AlertDescription>
          </Alert>
        )}

        {/* Mobile Quick-Switch Section Bar */}
        <div className="flex flex-col gap-2 lg:hidden">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {TABS.map((t) => {
              const Icon = t.icon;
              const isActive = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "border-teal-600 bg-teal-50 text-teal-800 shadow-xs"
                      : "border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  <Icon className="size-3.5" />
                  <span>{t.label}</span>
                  {t.id === "enquiries" && newEnqCount > 0 && (
                    <Badge className="ml-0.5 px-1.5 py-0 text-[10px]">
                      {newEnqCount}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <Tabs
          value={tab}
          onValueChange={(val) => setTab(val as AdminTab)}
          className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr] lg:items-start"
        >
          {/* Grouped Sidebar Navigation (Desktop) */}
          <aside className="hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs lg:sticky lg:top-20 lg:block">
            <nav className="flex flex-col gap-4" aria-label="Admin sections">
              {NAV_GROUPS.map((group) => (
                <div key={group.group} className="flex flex-col gap-1">
                  <div className="px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {group.group}
                  </div>
                  <div className="grid grid-cols-2 gap-1 sm:grid-cols-3 lg:grid-cols-1">
                    {group.items.map((t) => {
                      const Icon = t.icon;
                      const isActive = tab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setTab(t.id)}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-medium transition-all ${
                            isActive
                              ? "bg-teal-400/15 text-teal-200 ring-1 ring-teal-400/40"
                              : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                          }`}
                        >
                          <span className="flex items-center gap-2 truncate">
                            <Icon
                              className={`size-4 shrink-0 ${
                                isActive ? "text-teal-300" : ""
                              }`}
                            />
                            <span className="truncate">{t.label}</span>
                          </span>
                          {t.id === "enquiries" && newEnqCount > 0 && (
                            <Badge className="px-1.5 py-0 text-[10px]">
                              {newEnqCount}
                            </Badge>
                          )}
                          {t.id === "media" && (
                            <span className="font-mono text-[10px] opacity-70">
                              {mediaList.length + videoList.length}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </aside>

          <div className="min-w-0">

          {loadingData || !cms ? (
            <div className="flex items-center justify-center gap-2.5 py-16 text-sm text-muted-foreground">
              <Loader2 className="size-5 animate-spin text-teal-300" />
              <span>Loading website configuration...</span>
            </div>
          ) : (
            <>
              <TabsContent value="overview" className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
                  <Card className="border-emerald-200 bg-white shadow-xs">
                    <CardHeader className="pb-1">
                      <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-700">
                        <Users className="size-3.5" /> Online Now
                      </span>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="flex items-baseline gap-2 text-3xl text-slate-900">
                        <span>{onlineCount}</span>
                        <span className="text-xs font-normal text-slate-500">
                          live {onlineCount === 1 ? "visitor" : "visitors"}
                        </span>
                      </CardTitle>
                      {Object.keys(onlinePages).length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {Object.entries(onlinePages)
                            .slice(0, 3)
                            .map(([p, count]) => (
                              <span
                                key={p}
                                className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-600"
                              >
                                {p}: {count}
                              </span>
                            ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  <Card className="border-slate-200 bg-white shadow-xs">
                    <CardHeader className="pb-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                        Active Destinations
                      </span>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-3xl text-white">
                        {activeDestCount} / {cms.uniwaytravel_destinations.length}
                      </CardTitle>
                    </CardContent>
                  </Card>

                  <Card className="border-white/12 bg-card/75">
                    <CardHeader className="pb-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                        Live Sample Packages
                      </span>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-3xl text-white">
                        {activePkgCount} / {cms.uniwaytravel_packages.length}
                      </CardTitle>
                    </CardContent>
                  </Card>

                  <Card className="border-white/12 bg-card/75">
                    <CardHeader className="pb-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">
                        New Enquiries
                      </span>
                    </CardHeader>
                    <CardContent>
                      <CardTitle className="text-3xl text-white">
                        {newEnqCount}{" "}
                        <span className="text-base font-normal text-muted-foreground">
                          ({enquiries.length} total)
                        </span>
                      </CardTitle>
                    </CardContent>
                  </Card>

                  <Card className="border-white/12 bg-card/75">
                    <CardHeader className="pb-1">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                        Site Visibility
                      </span>
                    </CardHeader>
                    <CardContent>
                      <CardTitle
                        className={`text-3xl ${
                          cms.siteSettings.maintenanceMode
                            ? "text-red-300"
                            : "text-teal-300"
                        }`}
                      >
                        {cms.siteSettings.maintenanceMode
                          ? "Maintenance"
                          : "Public Live"}
                      </CardTitle>
                    </CardContent>
                  </Card>
                </div>

                <AdminCard
                  title="Quick Controls"
                  subtitle="Jump directly to any section to edit content, upload photos, review leads, or rotate admin credentials"
                >
                  <Separator />
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                    {TABS.filter((t) => t.id !== "overview").map((t) => {
                      const Icon = t.icon;
                      return (
                        <Button
                          key={t.id}
                          type="button"
                          variant="outline"
                          onClick={() => setTab(t.id)}
                          className="h-auto justify-start gap-2.5 px-4 py-3 text-left"
                        >
                          <Icon className="size-4 text-teal-300" />
                          <span>{t.label}</span>
                        </Button>
                      );
                    })}
                  </div>
                </AdminCard>
              </TabsContent>

              <TabsContent value="enquiries">
                <AdminEnquiriesPanel
                  enquiries={enquiries}
                  onUpdate={handleEnquiryUpdate}
                  onDelete={handleEnquiryDelete}
                />
              </TabsContent>

              <TabsContent value="settings">
                <SiteSettingsEditor cms={cms} onChange={updateCms} />
              </TabsContent>

              <TabsContent value="home">
                <HomePageEditor
                  cms={cms}
                  onChange={updateCms}
                  mediaList={mediaList}
                  videoList={videoList}
                  onMediaUploaded={(url) =>
                    setMediaList((prev) =>
                      prev.includes(url) ? prev : [url, ...prev]
                    )
                  }
                  onVideoUploaded={(url) =>
                    setVideoList((prev) =>
                      prev.includes(url) ? prev : [url, ...prev]
                    )
                  }
                />
              </TabsContent>

              <TabsContent value="destinations">
                <DestinationsEditor
                  cms={cms}
                  onChange={updateCms}
                  mediaList={mediaList}
                  onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
                />
              </TabsContent>

              <TabsContent value="packages">
                <PackagesEditor
                  cms={cms}
                  onChange={updateCms}
                  mediaList={mediaList}
                  onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
                />
              </TabsContent>

              <TabsContent value="about-contact">
                <AboutContactEditor
                  cms={cms}
                  onChange={updateCms}
                  mediaList={mediaList}
                  onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
                />
              </TabsContent>

              <TabsContent value="testimonials">
                <TestimonialsEditor cms={cms} onChange={updateCms} />
              </TabsContent>

              <TabsContent value="media">
                <MediaLibraryPanel
                  mediaList={mediaList}
                  videoList={videoList}
                  onMediaUploaded={(url) =>
                    setMediaList((prev) =>
                      prev.includes(url) ? prev : [url, ...prev]
                    )
                  }
                  onVideoUploaded={(url) =>
                    setVideoList((prev) =>
                      prev.includes(url) ? prev : [url, ...prev]
                    )
                  }
                  onMediaDeleted={(url, kind) => {
                    if (kind === "video") {
                      setVideoList((prev) => prev.filter((u) => u !== url));
                    } else {
                      setMediaList((prev) => prev.filter((u) => u !== url));
                    }
                  }}
                />
              </TabsContent>

              <TabsContent value="seo">
                <SeoAndBackupPanel
                  cms={cms}
                  onChange={updateCms}
                  onSaveImmediate={handleSave}
                />
              </TabsContent>

              <TabsContent value="security">
                <AdminSecurityPanel currentUsername={username} />
              </TabsContent>
            </>
          )}
          </div>
        </Tabs>
      </div>

      {/* Mobile Sticky Bottom Publish Bar */}
      {dirty && cms && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur-md lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-700">
              Unsaved changes ready
            </span>
            <Button
              size="sm"
              disabled={saving}
              onClick={() => handleSave()}
              className="bg-teal-700 text-white hover:bg-teal-800"
            >
              {saving ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Save className="size-3.5" />
              )}
              {saving ? "Publishing..." : "Save & Publish Live"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

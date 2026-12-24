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
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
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
    <div className="min-h-dvh bg-background pb-16 text-foreground">
      {/* Top Sticky Admin Header */}
      <header className="sticky top-0 z-40 border-b border-white/12 bg-background/90 px-4 py-3 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-200 to-amber-500 font-bold text-slate-950">
              U
            </div>
            <div>
              <div
                className="text-lg font-medium text-white"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Uniway Travel Admin CMS
              </div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
                <span>Signed in as {username}</span>
                <span>•</span>
                <Badge
                  variant={
                    cms?.siteSettings.maintenanceMode ? "destructive" : "accent"
                  }
                  className="px-2 py-0 text-[10px]"
                >
                  {cms?.siteSettings.maintenanceMode
                    ? "MAINTENANCE MODE"
                    : "PUBLIC LIVE"}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <Link href="/" target="_blank">
                <ExternalLink className="size-3.5" /> View Site
              </Link>
            </Button>

            <Button variant="outline" size="sm" onClick={loadWorkspace}>
              <RefreshCw className="size-3.5" /> Reload
            </Button>

            <Button
              size="sm"
              variant={dirty ? "default" : "accent"}
              disabled={!cms || saving}
              onClick={() => handleSave()}
            >
              {saving ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Save className="size-3.5" />
              )}
              {saving
                ? "Publishing..."
                : dirty
                ? "Save & Publish Live"
                : "Saved Live"}
            </Button>

            <Button variant="destructive" size="sm" onClick={handleLogout}>
              <LogOut className="size-3.5" /> Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto mt-5 flex max-w-7xl flex-col gap-5 px-4">
        {toast && (
          <Alert variant={toast.ok ? "success" : "destructive"}>
            <AlertDescription>{toast.msg}</AlertDescription>
          </Alert>
        )}

        <Tabs
          value={tab}
          onValueChange={(val) => setTab(val as AdminTab)}
          className="gap-5"
        >
          <TabsList>
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <TabsTrigger key={t.id} value={t.id}>
                  <Icon className="size-3.5" />
                  <span>{t.label}</span>
                  {t.id === "enquiries" && newEnqCount > 0 && (
                    <Badge className="ml-0.5 px-1.5 py-0 text-[10px]">
                      {newEnqCount}
                    </Badge>
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {loadingData || !cms ? (
            <div className="flex items-center justify-center gap-2.5 py-16 text-sm text-muted-foreground">
              <Loader2 className="size-5 animate-spin text-teal-300" />
              <span>Loading website configuration...</span>
            </div>
          ) : (
            <>
              <TabsContent value="overview" className="flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  <Card className="border-white/12 bg-card/75">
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
                  onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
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
                  onMediaUploaded={(url) => setMediaList((prev) => [url, ...prev])}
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
        </Tabs>
      </div>
    </div>
  );
}

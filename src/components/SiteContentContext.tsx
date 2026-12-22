"use client";

import React, { createContext, useContext } from "react";
import { SiteCmsData } from "@/lib/site-schema";

const SiteContentContext = createContext<SiteCmsData | null>(null);

export function SiteContentProvider({
  initialData,
  children,
}: {
  initialData: SiteCmsData;
  children: React.ReactNode;
}) {
  return (
    <SiteContentContext.Provider value={initialData}>
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent(): SiteCmsData {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}

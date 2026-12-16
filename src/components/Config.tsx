"use client";

import React, { createContext, useContext, useMemo } from "react";
import { usePathname } from "next/navigation";
import {
  SITE_CONFIG,
  DEFAULT_META,
  ActivePageKey,
  NavItem,
  getActivePageFromPath,
  getNavItems,
  getHeaderCta,
  sectionUrl,
} from "@/config/siteConfig";

interface SiteConfigContextValue {
  site: typeof SITE_CONFIG;
  meta: typeof DEFAULT_META;
  activePage: ActivePageKey;
  navItems: NavItem[];
  cta: { label: string; href: string };
  showAmbientOrbs: boolean;
  showTechSvgStore: boolean;
  sectionUrl: (hash: string) => string;
}

const SiteConfigContext = createContext<SiteConfigContextValue | null>(null);

export function Config({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const activePage = getActivePageFromPath(pathname);

  const value = useMemo<SiteConfigContextValue>(() => {
    const isHome = activePage === "home";
    return {
      site: SITE_CONFIG,
      meta: DEFAULT_META,
      activePage,
      navItems: getNavItems(activePage),
      cta: getHeaderCta(activePage),
      showAmbientOrbs: isHome,
      showTechSvgStore: isHome,
      sectionUrl: (hash: string) => sectionUrl(hash, activePage),
    };
  }, [activePage]);

  return (
    <SiteConfigContext.Provider value={value}>
      {children}
    </SiteConfigContext.Provider>
  );
}

export function useSiteConfig(): SiteConfigContextValue {
  const ctx = useContext(SiteConfigContext);
  if (!ctx) {
    throw new Error("useSiteConfig must be used inside <Config> provider.");
  }
  return ctx;
}

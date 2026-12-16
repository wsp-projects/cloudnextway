export type ActivePageKey = "home" | "services" | "projects" | "about" | "contact";

export interface NavItem {
  key: string;
  label: string;
  href: string;
}

const SITE_PHONE = process.env.NEXT_PUBLIC_SITE_PHONE || "+1 (888) 555-099";

export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  brandFirst: "CloudNext",
  brandSecond: "Way",
  name: "cloudnextway",
  fullName: "Cloud Next Way",
  author: "Cloud Next Way",
  email: "info@cloudnextway.com",
  phone: SITE_PHONE,
  phoneHref: `tel:${SITE_PHONE.replace(/[^+\d]/g, "")}`,
  hubs: "San Francisco • London • Tokyo",
  labLocations: "San Francisco, CA & London, UK",
  availability: "Available for Hire",
  nextSprint: "Next Sprint Starts: Next Monday",
  regionMode: "Remote • Worldwide",
  responseTime: "< 4 Hours on Business Days",
  copyrightYear: "2026",
} as const;

export const DEFAULT_META = {
  title: "Cloud Next Way | Web Design, Modern Development & Creative AI Studio",
  description:
    "Cloud Next Way is a premier website design and full-stack development studio specializing in HTML5, CSS3, SCSS, WordPress, PHP, React, Next.js, WooCommerce, AI Technology, Figma, Photoshop, and Illustrator.",
  keywords:
    "Website Designing, Web Development, HTML5, CSS3, SCSS, WordPress, PHP, React, Next.js, WooCommerce, AI Technology, Photoshop, Illustrator, Figma",
  ogImage:
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
} as const;

export function getActivePageFromPath(pathname: string): ActivePageKey {
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/about")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  return "home";
}

export function sectionUrl(hash: string, activePage: ActivePageKey): string {
  const anchor = `#${hash.replace(/^#/, "")}`;
  return activePage === "home" ? anchor : `/${anchor}`;
}

export function getNavItems(activePage: ActivePageKey): NavItem[] {
  return [
    {
      key: "home",
      label: "Home",
      href: activePage === "home" ? "#hero" : "/",
    },
    {
      key: "home-workspace",
      label: "Design & Code",
      href: sectionUrl("workspace", activePage),
    },
    // {
    //   key: "home-portfolio",
    //   label: "Portfolio",
    //   href: sectionUrl("portfolio", activePage),
    // },
    {
      key: "services",
      label: "Services",
      href: "/services",
    },
    {
      key: "projects",
      label: "Projects",
      href: "/projects",
    },
    {
      key: "about",
      label: "About",
      href: "/about",
    },
    {
      key: "contact",
      label: "Contact",
      href: "/contact",
    },
  ];
}

export function getHeaderCta(activePage: ActivePageKey): {
  label: string;
  href: string;
} {
  let label = "Start a Project";
  if (activePage === "about") {
    label = "Work With Us";
  } else if (activePage === "services" || activePage === "projects") {
    label = "Start Project";
  }

  return {
    label,
    href: activePage === "home" ? "#contact" : "/contact",
  };
}

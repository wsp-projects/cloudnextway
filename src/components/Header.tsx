"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSiteConfig } from "@/components/Config";

export function Header() {
  const { site, activePage, navItems, cta, showAmbientOrbs, showTechSvgStore } =
    useSiteConfig();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      {showAmbientOrbs && (
        <>
          <div className="bright-ambient-orb orb-indigo" />
          <div className="bright-ambient-orb orb-pink" />
          <div className="bright-ambient-orb orb-cyan" />
        </>
      )}

      {showTechSvgStore && (
        <object
          data="/assets/svg/tech-icons.svg"
          type="image/svg+xml"
          style={{ display: "none" }}
          aria-hidden="true"
        />
      )}

      <header className={`main-navbar fixed-top${scrolled ? " navbar-scrolled" : ""}`}>
        <div className="container-fluid px-lg-5">
          <div className="d-flex align-items-center justify-content-between">
            {/* Brand Logo */}
            <Link href="/" className="brand-logo-wrap">
              <svg className="brand-icon-svg" viewBox="0 0 40 40" fill="none">
                <rect width="40" height="40" rx="12" fill="url(#navBrandGrad)" />
                <defs>
                  <linearGradient id="navBrandGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                </defs>
                <circle cx="20" cy="20" r="7" fill="#FFFFFF" />
                <path d="M12 14 L28 14 L20 26 Z" fill="rgba(255,255,255,0.3)" />
              </svg>
              <span className="brand-name">
                {site.brandFirst}
                <span>{site.brandSecond}</span>
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="d-none d-xl-flex align-items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`nav-link-bright${item.key === activePage ? " active" : ""}`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Right Action Pill & CTA */}
            <div className="d-flex align-items-center gap-3">
              <Link href={cta.href} className="btn btn-primary-gradient d-none d-sm-inline-flex">
                <span>{cta.label}</span>
                <i className="bi bi-arrow-right" />
              </Link>

              {/* Mobile Menu Button */}
              <button
                className="btn btn-secondary-light d-xl-none"
                type="button"
                aria-controls="mobileMenu"
                aria-expanded={mobileOpen}
                aria-label="Toggle navigation"
                onClick={() => setMobileOpen((prev) => !prev)}
                suppressHydrationWarning
              >
                <i className={`bi ${mobileOpen ? "bi-x-lg" : "bi-list"} fs-4`} />
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Navigation */}
          <div className={`collapse d-xl-none pt-3${mobileOpen ? " show" : ""}`} id="mobileMenu">
            <div className="p-3 bg-white rounded-3 shadow-sm border border-light d-flex flex-column gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`nav-link-bright${item.key === activePage ? " active" : ""}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href={cta.href}
                className="btn btn-primary-gradient w-100 mt-2"
                onClick={() => setMobileOpen(false)}
              >
                {cta.label}
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

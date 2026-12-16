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
            <Link href="/">
              <img src="/assets/images/logo.png" alt={site.brandFirst} className="logo" />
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
              <a
                href={site.phoneHref}
                className="d-none d-xxl-inline-flex align-items-center gap-2 text-heading text-decoration-none font-mono small fw-semibold"
              >
                <i className="bi bi-telephone-fill text-primary" />
                <span>{site.phone}</span>
              </a>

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
              <a
                href={site.phoneHref}
                className="nav-link-bright d-flex align-items-center gap-2"
                onClick={() => setMobileOpen(false)}
              >
                <i className="bi bi-telephone-fill text-primary" />
                <span>{site.phone}</span>
              </a>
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

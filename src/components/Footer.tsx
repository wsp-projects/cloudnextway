"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSiteConfig } from "@/components/Config";

export function Footer() {
  const { site, sectionUrl } = useSiteConfig();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const servicesSectionUrl = sectionUrl("services");

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bright-footer">
        <div className="container-fluid px-lg-5">
          <div className="row g-5 mb-5">
            <div className="col-lg-4">
              <Link href="/">
              <img src="/assets/images/logo.png" alt={site.brandFirst} className="logo" />
            </Link>
              <p className="text-muted mb-4 max-w-400">
                A bespoke digital design and full-stack engineering studio transforming modern brands through Figma, Adobe CC, React, Next.js, WordPress, WooCommerce, and AI technology.
              </p>
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <span className="badge bg-light text-muted border border-light font-mono p-2">
                  HTML5 &bull; CSS3 &bull; SCSS
                </span>
                <span className="badge bg-light text-muted border border-light font-mono p-2">
                  REACT &bull; NEXT.JS
                </span>
                <span className="badge bg-light text-muted border border-light font-mono p-2">
                  WORDPRESS &bull; WOO
                </span>
                <span className="badge bg-light text-muted border border-light font-mono p-2">
                  AI TECH
                </span>
              </div>
            </div>

            <div className="col-sm-6 col-lg-2">
              <h6 className="fw-bold text-heading font-mono mb-3">ENGINEERING</h6>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                HTML5 &amp; CSS3
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                SCSS Architecture
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                React &amp; Next.js 15
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                WordPress Themes
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                PHP 8 Backend
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                WooCommerce Stores
              </Link>
            </div>

            <div className="col-sm-6 col-lg-2">
              <h6 className="fw-bold text-heading font-mono mb-3">GRAPHIC &amp; AI</h6>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                Figma Design Systems
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                Adobe Photoshop CC
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                Adobe Illustrator Vector
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                AI Chatbots &amp; UX
              </Link>
              <Link href={servicesSectionUrl} className="footer-nav-link">
                Brand Visual Identity
              </Link>
            </div>

            <div className="col-sm-6 col-lg-2">
              <h6 className="fw-bold text-heading font-mono mb-3">STUDIO</h6>
              <Link href="/about" className="footer-nav-link">
                About {site.name}
              </Link>
              <Link href="/projects" className="footer-nav-link">
                Client Case Studies
              </Link>
              <Link href="/services" className="footer-nav-link">
                Full Service Catalog
              </Link>
              <Link href="/contact" className="footer-nav-link">
                Contact &amp; Schedule
              </Link>
            </div>

            <div className="col-sm-6 col-lg-2">
              <h6 className="fw-bold text-heading font-mono mb-3">STUDIO STATUS</h6>
              <div className="p-3 bg-white rounded-3 border border-light font-mono small shadow-sm">
                <div className="text-success fw-bold d-flex align-items-center gap-2 mb-2">
                  <span className="dot-pulse-green" />
                  <span>{site.availability}</span>
                </div>
                <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                  {site.nextSprint}
                </div>
                <div className="text-muted" style={{ fontSize: "0.75rem" }}>
                  {site.regionMode}
                </div>
                <a
                  href={site.phoneHref}
                  className="d-inline-flex align-items-center gap-2 text-heading text-decoration-none fw-bold mt-2"
                  style={{ fontSize: "0.78rem" }}
                >
                  <i className="bi bi-telephone-fill text-primary" />
                  <span>{site.phone}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-top border-light d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 font-mono small text-muted">
            <div>
              &copy; {site.copyrightYear} {site.fullName}. All rights reserved.
            </div>
            <div className="d-flex gap-4">
              <Link href="/contact" className="text-muted text-decoration-none">
                Privacy Policy
              </Link>
              <Link href="/contact" className="text-muted text-decoration-none">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <button
        id="btnBackToTop"
        aria-label="Back to Top"
        onClick={scrollToTop}
        suppressHydrationWarning
        style={{
          opacity: showBackToTop ? 1 : 0,
          visibility: showBackToTop ? "visible" : "hidden",
        }}
      >
        <i className="bi bi-chevron-up" />
      </button>
    </>
  );
}

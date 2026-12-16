import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/siteConfig";
import { PortfolioSection } from "@/components/PortfolioSection";

export const metadata: Metadata = {
  title: `Client Case Studies & Projects | ${SITE_CONFIG.fullName}`,
  description:
    "Explore our client portfolio across React, Next.js, WordPress, WooCommerce, and Figma graphic design.",
};

export default function ProjectsPage() {
  return (
    <>
      {/* Banner */}
      <section
        className="pb-5"
        style={{
          paddingTop: "140px",
          background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
        }}
      >
        <div className="container-fluid px-lg-5">
          <div className="max-w-850" data-reveal="fade-up">
            <div className="hero-pill-badge mb-3">CURATED PORTFOLIO</div>
            <h1 className="display-3 fw-bold mb-4">
              Real Client Case Studies &amp; Launches
            </h1>
            <p className="text-muted fs-4">
              Explore our client results across headless e-commerce, custom WordPress platforms, Next.js web applications, and complete Figma design systems.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <PortfolioSection variant="projects" />
    </>
  );
}

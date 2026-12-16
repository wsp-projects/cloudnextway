"use client";

import { useState } from "react";
import Link from "next/link";

type WorkspaceView = "figma" | "code" | "live";

export function WorkspaceSwitcher() {
  const [activeView, setActiveView] = useState<WorkspaceView>("figma");

  return (
    <section id="workspace" className="py-5 bg-subtle border-top border-bottom border-light">
      <div className="container-fluid px-lg-5">
        <div className="text-center max-w-750 mx-auto mb-5" data-reveal="fade-up">
          <div className="hero-pill-badge mb-3">INTERACTIVE WORKBENCH</div>
          <h2 className="display-4 fw-bold mb-3">From Design Canvas to Production Code</h2>
          <p className="text-muted fs-5">
            See how our design in Figma &amp; Adobe CC transforms into pristine code in React, Next.js, and WordPress WooCommerce. Click the tabs below to switch live modes!
          </p>
        </div>

        <div className="workspace-switcher-card" data-reveal="zoom-in">
          {/* Interactive Header Bar */}
          <div className="workspace-header-bar">
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="fw-bold text-heading font-mono small d-flex align-items-center gap-2">
                <i className="bi bi-display text-primary" /> WORKSPACE PREVIEWER:
              </span>
              <div className="workspace-tabs">
                <button
                  type="button"
                  className={`workspace-tab-btn${activeView === "figma" ? " active" : ""}`}
                  onClick={() => setActiveView("figma")}
                  suppressHydrationWarning
                >
                  <i className="bi bi-bezier2 me-1" /> 1. Figma &amp; Graphic View
                </button>
                <button
                  type="button"
                  className={`workspace-tab-btn${activeView === "code" ? " active" : ""}`}
                  onClick={() => setActiveView("code")}
                  suppressHydrationWarning
                >
                  <i className="bi bi-code-slash me-1" /> 2. Source Code (React + SCSS)
                </button>
                <button
                  type="button"
                  className={`workspace-tab-btn${activeView === "live" ? " active" : ""}`}
                  onClick={() => setActiveView("live")}
                  suppressHydrationWarning
                >
                  <i className="bi bi-eye me-1" /> 3. Live Rendered Storefront
                </button>
              </div>
            </div>

            <div className="d-none d-md-flex align-items-center gap-2 text-muted font-mono small">
              <span className="badge bg-success bg-opacity-10 text-success p-2">
                ✓ PIXEL PERFECT SYNC
              </span>
            </div>
          </div>

          {/* View 1: Figma & Graphic Design Inspection */}
          {activeView === "figma" && (
            <div id="viewFigma" className="p-4 p-lg-5">
              <div className="row align-items-center g-4">
                <div className="col-lg-7">
                  <div className="p-4 bg-light rounded-4 border border-light">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <span className="font-mono small text-muted">
                        <i className="bi bi-layers-fill text-primary me-2" />
                        Figma Frame: E-Commerce Luxury Storefront [1440 x 900]
                      </span>
                      <span className="badge bg-dark font-mono text-white">100% Vector</span>
                    </div>
                    <div className="bg-white p-4 rounded-3 shadow-sm border border-light text-center">
                      <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-4">
                        <span className="fw-bold text-primary font-mono">AURORA BOTANICALS</span>
                        <div className="d-flex gap-3 small text-muted">
                          <span>Collections</span>
                          <span>Ingredients</span>
                          <span>AI Skin Diagnosis</span>
                          <span>Cart (2)</span>
                        </div>
                      </div>
                      <div className="row g-3 align-items-center text-start">
                        <div className="col-md-7">
                          <span className="badge bg-primary bg-opacity-10 text-primary mb-2">
                            ORGANIC FORMULATION
                          </span>
                          <h4 className="fw-bold text-heading">
                            Radiant Botanical Restorative Serum
                          </h4>
                          <p className="text-muted small">
                            Crafted with custom typography, balanced golden ratio spacing, and bespoke Adobe Illustrator vector botanicals.
                          </p>
                          <button
                            type="button"
                            className="btn btn-primary-gradient btn-sm px-3"
                            suppressHydrationWarning
                          >
                            Add to Bag • $94
                          </button>
                        </div>
                        <div className="col-md-5 text-center">
                          <div
                            className="p-4 rounded-4"
                            style={{
                              background: "linear-gradient(135deg, #EEF2FF 0%, #FCE7F3 100%)",
                            }}
                          >
                            <i className="bi bi-droplet-half fs-1 text-primary" />
                            <div className="fw-bold small text-heading mt-2">Active Serum v2</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-5">
                  <h4 className="fw-bold text-heading mb-3">Graphic Design &amp; UI System Specs</h4>
                  <p className="text-muted small mb-4">
                    Designed in <strong>Figma</strong> with auto-layout v5, reusable component tokens, and high-resolution assets retouched in <strong>Adobe Photoshop</strong> and drawn in <strong>Adobe Illustrator</strong>.
                  </p>

                  <div className="d-flex flex-column gap-3 font-mono small">
                    <div className="p-3 bg-light rounded-3 border border-light d-flex justify-content-between align-items-center">
                      <span className="text-muted">COLOR PALETTES:</span>
                      <div className="d-flex gap-2">
                        <span
                          className="rounded-circle border"
                          style={{ width: 20, height: 20, background: "#4F46E5" }}
                          title="#4F46E5"
                        />
                        <span
                          className="rounded-circle border"
                          style={{ width: 20, height: 20, background: "#EC4899" }}
                          title="#EC4899"
                        />
                        <span
                          className="rounded-circle border"
                          style={{ width: 20, height: 20, background: "#06B6D4" }}
                          title="#06B6D4"
                        />
                        <span
                          className="rounded-circle border"
                          style={{ width: 20, height: 20, background: "#10B981" }}
                          title="#10B981"
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-light rounded-3 border border-light d-flex justify-content-between">
                      <span className="text-muted">TYPOGRAPHY:</span>
                      <span className="fw-bold text-heading">Plus Jakarta Sans &amp; Inter</span>
                    </div>

                    <div className="p-3 bg-light rounded-3 border border-light d-flex justify-content-between">
                      <span className="text-muted">ASSET TOOLING:</span>
                      <span className="text-primary fw-bold">
                        Photoshop (Assets) + Illustrator (SVG)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* View 2: Source Code (React + SCSS + Next.js) */}
          {activeView === "code" && (
            <div id="viewCode" className="p-4 p-lg-5">
              <div className="p-4 rounded-4 bg-dark text-white font-mono small shadow-inner">
                <div className="d-flex justify-content-between pb-3 mb-3 border-bottom border-secondary border-opacity-25">
                  <span className="text-cyan">
                    <i className="bi bi-file-code me-2" />
                    ProductHero.tsx (Next.js 15 + SCSS Modules)
                  </span>
                  <span className="text-muted">TypeScript • Strict</span>
                </div>
                <pre className="mb-0 text-light" style={{ lineHeight: 1.7, overflowX: "auto" }}>
                  <span className="text-purple">import</span> React{" "}
                  <span className="text-purple">from</span>{" "}
                  <span className="text-warning">&apos;react&apos;</span>;{"\n"}
                  <span className="text-purple">import</span> {"{ useWooCommerceCart }"}{" "}
                  <span className="text-purple">from</span>{" "}
                  <span className="text-warning">&apos;@/hooks/useWoo&apos;</span>;{"\n"}
                  <span className="text-purple">import</span> styles{" "}
                  <span className="text-purple">from</span>{" "}
                  <span className="text-warning">&apos;./ProductHero.module.scss&apos;</span>;
                  {"\n\n"}
                  <span className="text-muted">
                    {"// Next.js Server Component with AI-driven Personalization"}
                  </span>
                  {"\n"}
                  <span className="text-cyan">export default function</span>{" "}
                  <span className="text-success">ProductHero</span>
                  {"({ product, aiRecommendation }) {\n  "}
                  <span className="text-cyan">const</span> {"{ addItem, isSyncing } = useWooCommerceCart();"}
                  {"\n\n  "}
                  <span className="text-purple">return</span>
                  {" (\n    <"}
                  <span className="text-danger">section</span>{" "}
                  <span className="text-cyan">className</span>
                  {"={styles.heroContainer}>\n      <"}
                  <span className="text-danger">div</span>{" "}
                  <span className="text-cyan">className</span>
                  {"={styles.productVisual}>\n        <"}
                  <span className="text-danger">img</span>{" "}
                  <span className="text-cyan">src</span>
                  {"={product.imageUrl} "}
                  <span className="text-cyan">alt</span>
                  {"={product.title} "}
                  <span className="text-cyan">loading</span>=
                  <span className="text-warning">&quot;lazy&quot;</span>
                  {" />\n      </"}
                  <span className="text-danger">div</span>
                  {">\n      <"}
                  <span className="text-danger">div</span>{" "}
                  <span className="text-cyan">className</span>
                  {"={styles.details}>\n        <"}
                  <span className="text-danger">h1</span>
                  {">{product.name}</"}
                  <span className="text-danger">h1</span>
                  {">\n        <"}
                  <span className="text-danger">p</span>
                  {">{product.description}</"}
                  <span className="text-danger">p</span>
                  {">\n        <"}
                  <span className="text-danger">button</span>{" "}
                  <span className="text-cyan">onClick</span>
                  {"={() => addItem(product.id)} "}
                  <span className="text-cyan">disabled</span>
                  {"={isSyncing}>\n          Add to Cart • ${product.price}\n        </"}
                  <span className="text-danger">button</span>
                  {">\n      </"}
                  <span className="text-danger">div</span>
                  {">\n    </"}
                  <span className="text-danger">section</span>
                  {">\n  );\n}"}
                </pre>
              </div>
            </div>
          )}

          {/* View 3: Live Rendered Storefront */}
          {activeView === "live" && (
            <div id="viewLive" className="p-4 p-lg-5">
              <div
                className="p-4 p-md-5 rounded-4 shadow-sm border border-light text-center"
                style={{ background: "linear-gradient(135deg, #F8FAFC 0%, #FFFFFF 100%)" }}
              >
                <span className="badge bg-success bg-opacity-10 text-success font-mono mb-2">
                  LIVE PRODUCTION READY
                </span>
                <h2 className="display-5 fw-bold text-heading mb-3">
                  Live Interactive Storefront Experience
                </h2>
                <p className="text-muted max-w-600 mx-auto mb-4">
                  Rendered with Next.js 15 SSR, custom SCSS styling, WooCommerce checkout API, and instant client-side cart updates with sub-50ms latency.
                </p>
                <div className="d-flex justify-content-center gap-3 flex-wrap">
                  <Link href="/projects" className="btn btn-primary-gradient">
                    Explore Live Store Projects
                  </Link>
                  <Link href="/contact" className="btn btn-secondary-light">
                    Request Custom Demo
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

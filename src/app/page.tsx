import type { Metadata } from "next";
import { DEFAULT_META, SITE_CONFIG } from "@/config/siteConfig";
import { HeroAuroraCanvas } from "@/components/HeroAuroraCanvas";
import { MetricsCounters } from "@/components/MetricsCounters";
import { WorkspaceSwitcher } from "@/components/WorkspaceSwitcher";
import { PortfolioSection } from "@/components/PortfolioSection";
import { TestimonialsSlider } from "@/components/TestimonialsSlider";
import { HomeConsultForm } from "@/components/HomeConsultForm";

export const metadata: Metadata = {
  title: DEFAULT_META.title,
  description: DEFAULT_META.description,
  keywords: DEFAULT_META.keywords,
  openGraph: {
    title: "Cloud Next Way | Web Design & Full-Stack AI Studio",
    description:
      "Crafting bespoke websites, headless e-commerce, and creative AI experiences with React, Next.js, WordPress, WooCommerce, and Figma.",
    images: [{ url: DEFAULT_META.ogImage }],
  },
};

const MARQUEE_ITEMS = [
  { icon: "bi-filetype-html fs-4 text-danger", label: "HTML5 Semantic Architecture" },
  { icon: "bi-filetype-css fs-4 text-primary", label: "CSS3 Responsive Grid & Flexbox" },
  { icon: "bi-filetype-sass fs-4", color: "#CF649A", label: "SCSS Modular Styling" },
  { icon: "bi-wordpress fs-4", color: "#21759B", label: "WordPress Custom Themes" },
  { icon: "bi-filetype-php fs-4", color: "#777BB4", label: "PHP 8.3 Backend Development" },
  { icon: "bi-radioactive fs-4", color: "#61DAFB", label: "React Interactive UI" },
  { icon: "bi-triangle-fill fs-4 text-dark", label: "Next.js 15 Server Components" },
  { icon: "bi-cart3 fs-4", color: "#96588A", label: "WooCommerce E-Commerce" },
  { icon: "bi-robot fs-4 text-secondary", label: "AI Technology & Smart Bots" },
  { icon: "bi-bezier2 fs-4", color: "#A259FF", label: "Figma Design Systems" },
  { icon: "bi-image fs-4", color: "#31A8FF", label: "Adobe Photoshop CC" },
  { icon: "bi-vector-pen fs-4", color: "#FF9A00", label: "Adobe Illustrator Vector" },
  // Duplicate set for seamless loop
  { icon: "bi-filetype-html fs-4 text-danger", label: "HTML5 Semantic Architecture" },
  { icon: "bi-filetype-css fs-4 text-primary", label: "CSS3 Responsive Grid & Flexbox" },
  { icon: "bi-filetype-sass fs-4", color: "#CF649A", label: "SCSS Modular Styling" },
  { icon: "bi-wordpress fs-4", color: "#21759B", label: "WordPress Custom Themes" },
  { icon: "bi-radioactive fs-4", color: "#61DAFB", label: "React Interactive UI" },
  { icon: "bi-triangle-fill fs-4 text-dark", label: "Next.js 15 Server Components" },
];

const HOME_SERVICES = [
  {
    delay: 0,
    iconBoxClass: "service-icon-box indigo",
    iconClass: "bi-code-slash fs-2",
    title: "HTML5, CSS3 & SCSS Web Design",
    description:
      "Semantic, accessible, and ultra-responsive markup structured with modern SCSS nesting, mixins, variables, and CSS Grid. Zero bloated dependencies and 100% compliant with W3C web standards.",
    badges: ["HTML5 Semantic", "CSS3 Flexbox", "SCSS Architecture", "Mobile-First"],
  },
  {
    delay: 100,
    iconBoxClass: "service-icon-box cyan",
    iconClass: "bi-lightning-charge-fill fs-2",
    title: "React & Next.js 15 Web Apps",
    description:
      "Hyper-fast web applications powered by React Server Components, Next.js App Router, dynamic routing, and automated SEO prerendering. Uncompromising performance and instant page transitions.",
    badges: ["React 18", "Next.js App Router", "Server Actions", "Edge Caching"],
  },
  {
    delay: 200,
    iconBoxClass: "service-icon-box pink",
    iconClass: "bi-wordpress fs-2",
    title: "WordPress & PHP 8 Development",
    description:
      "Custom-built bespoke WordPress themes from scratch with zero generic templates. Clean object-oriented PHP, custom post types, Gutenberg blocks, and advanced custom fields (ACF Pro).",
    badges: ["WordPress Core", "PHP 8.3 OOP", "ACF Pro", "Custom Gutenberg"],
  },
  {
    delay: 300,
    iconBoxClass: "service-icon-box purple",
    iconClass: "bi-bag-check-fill fs-2",
    title: "WooCommerce & E-Commerce Stores",
    description:
      "High-converting digital storefronts with seamless multi-currency payment gateways (Stripe, PayPal, Apple Pay), customized checkout funnels, inventory syncing, and lightning fast catalog navigation.",
    badges: ["WooCommerce", "Stripe & PayPal", "1-Click Checkout", "Speed Optimized"],
  },
  {
    delay: 400,
    iconBoxClass: "service-icon-box emerald",
    iconClass: "bi-robot fs-2",
    title: "AI Technology & Smart UX Integration",
    description:
      "Supercharge your website with generative AI capabilities: custom trained AI customer chatbots, personalized content recommenders, automated multilingual translation, and predictive search.",
    badges: ["OpenAI & Claude APIs", "Smart Chatbots", "Predictive Search", "AI Personalization"],
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO SECTION WITH LUMINOUS AURORA CANVAS & INTERACTIVE SVG STUDIO */}
      <section id="hero" className="hero-bright-section">
        <HeroAuroraCanvas />

        <div className="container-fluid px-lg-5 position-relative" style={{ zIndex: 10 }}>
          <div className="row align-items-center g-5">
            {/* Left Hero Copy */}
            <div className="col-lg-6" data-reveal="slide-right">
              <div className="hero-pill-badge">
                <span>MODERN WEB DESIGN &amp; DEVELOPMENT AGENCY </span>
              </div>

              <h1 className="hero-main-title">
                Crafting Bespoke <br />
                <span className="text-gradient-primary">Websites, E-Commerce</span> <br />
                &amp; <span className="shimmer-text-bright">Creative AI Solutions</span>
              </h1>

              <p className="hero-main-desc">
                We design award-winning digital experiences from high-fidelity{" "}
                <strong>Figma, Photoshop, and Illustrator</strong> prototypes to blazing-fast code
                with{" "}
                <strong>
                  React, Next.js, WordPress, WooCommerce, HTML5, CSS3, SCSS, PHP
                </strong>
                , and smart <strong>AI Technology</strong>.
              </p>

              {/* Action Buttons */}
              <div className="d-flex flex-wrap align-items-center gap-3 mb-5">
                <a href="#contact" className="btn btn-primary-gradient btn-lg px-4 py-3">
                  <span>Schedule Free Design Consultation</span>
                  <i className="bi bi-arrow-up-right-circle-fill ms-2" />
                </a>
                <a href="#workspace" className="btn btn-secondary-light btn-lg px-4 py-3">
                  <span>View Design &amp; Code Demo</span>
                  <i className="bi bi-code-slash ms-2" />
                </a>
              </div>

              {/* Highlight Tech Icons Row */}
              <div>
                <div className="text-muted small font-mono fw-bold text-uppercase mb-3">
                  Core Technologies We Master:
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <span className="tech-icon-pill">
                    <i className="bi bi-filetype-html text-danger fs-5" /> HTML5 &amp; CSS3
                  </span>
                  <span className="tech-icon-pill">
                    <i className="bi bi-filetype-sass text-pink fs-5" style={{ color: "#CF649A" }} />{" "}
                    SCSS / Sass
                  </span>
                  <span className="tech-icon-pill">
                    <i className="bi bi-wordpress text-primary fs-5" /> WordPress &amp; PHP
                  </span>
                  <span className="tech-icon-pill">
                    <i
                      className="bi bi-bag-check-fill text-purple fs-5"
                      style={{ color: "#96588A" }}
                    />{" "}
                    WooCommerce
                  </span>
                  <span className="tech-icon-pill">
                    <i className="bi bi-lightning-charge-fill text-cyan fs-5" /> React &amp; Next.js
                  </span>
                  <span className="tech-icon-pill">
                    <i className="bi bi-robot text-secondary fs-5" /> AI Technology
                  </span>
                  <span className="tech-icon-pill">
                    <i className="bi bi-palette-fill text-warning fs-5" /> Figma &amp; Adobe CC
                  </span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual: Interactive Vector Studio Graphic */}
            <div className="col-lg-6" data-reveal="zoom-in">
              <div className="card-tilt-3d p-2 shadow-lg">
                <object
                  data="/assets/svg/creative-hero.svg"
                  type="image/svg+xml"
                  className="w-100 h-100 rounded-3"
                  aria-label="Creative Studio Illustration"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE MARQUEE */}
      <section className="bright-marquee-wrap">
        <div className="bright-marquee-track">
          {MARQUEE_ITEMS.map((item, idx) => (
            <div key={`${item.label}-${idx}`} className="tech-icon-pill">
              <i
                className={`bi ${item.icon}`}
                style={item.color ? { color: item.color } : undefined}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* REAL-TIME PERFORMANCE & METRICS COUNTERS */}
      <MetricsCounters />

      {/* ALL SERVICES & CAPABILITIES GRID */}
      <section id="services" className="py-5 my-5">
        <div className="container-fluid px-lg-5">
          <div className="text-center max-w-750 mx-auto mb-5" data-reveal="fade-up">
            <div className="hero-pill-badge mb-3">COMPLETE DIGITAL CRAFTSMANSHIP</div>
            <h2 className="display-4 fw-bold mb-3">Our Core Services &amp; Tech Stack</h2>
            <p className="text-muted fs-5">
              From pixel-perfect vector graphics in Figma, Photoshop, and Illustrator to lightning-fast frontend engineering and scalable e-commerce backends.
            </p>
          </div>

          <div className="row g-4">
            {HOME_SERVICES.map((service) => (
              <div
                key={service.title}
                className="col-lg-4 col-md-6"
                data-reveal="fade-up"
                data-delay={service.delay}
              >
                <div className="card-tilt-3d p-4 p-xl-5 h-100 d-flex flex-column">
                  <div className={service.iconBoxClass}>
                    <i className={`bi ${service.iconClass}`} />
                  </div>
                  <h3 className="h4 fw-bold mb-3">{service.title}</h3>
                  <p className="text-muted mb-4 flex-grow-1">{service.description}</p>
                  <div className="pt-3 border-top border-light">
                    {service.badges.map((badge) => (
                      <span key={badge} className="tech-spec-badge">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Service 6: Graphic Design: Photoshop, Illustrator, Figma */}
            <div className="col-lg-4 col-md-6" data-reveal="fade-up" data-delay="500">
              <div className="card-tilt-3d p-4 p-xl-5 h-100 d-flex flex-column">
                <div className="service-icon-box amber">
                  <i className="bi bi-palette-fill fs-2" />
                </div>
                <h3 className="h4 fw-bold mb-3">
                  Graphic Design: Figma, Photoshop &amp; Illustrator
                </h3>
                <p className="text-muted mb-4 flex-grow-1">
                  Comprehensive UI/UX design systems in <strong>Figma</strong>, brand visual identity, custom vector illustrations in <strong>Adobe Illustrator</strong>, and high-impact digital photo manipulation in <strong>Adobe Photoshop</strong>.
                </p>
                <div className="pt-3 border-top border-light">
                  <span className="tech-spec-badge">Figma Pro</span>
                  <span className="tech-spec-badge">Adobe Photoshop</span>
                  <span className="tech-spec-badge">Adobe Illustrator</span>
                  <span className="tech-spec-badge">Design Systems</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE DESIGN VS CODE VS LIVE WORKSPACE SWITCHER */}
      <WorkspaceSwitcher />

      {/* SHOWCASE PORTFOLIO PROJECTS */}
      <PortfolioSection variant="home" />

      {/* CLIENT TESTIMONIALS SLIDER */}
      <TestimonialsSlider />

      {/* INTERACTIVE CONSULTATION & CONTACT FORM */}
      <section id="contact" className="py-5 bg-subtle border-top border-light">
        <div className="container-fluid px-lg-5">
          <div className="row g-5">
            <div className="col-lg-5" data-reveal="slide-right">
              <div className="hero-pill-badge mb-3">GET IN TOUCH</div>
              <h2 className="display-4 fw-bold mb-4">
                Let&apos;s Build Your Next Digital Masterpiece
              </h2>
              <p className="text-muted fs-5 mb-5">
                Whether you need a full Figma UI/UX design, custom WordPress/WooCommerce engineering, or a next-generation React &amp; Next.js web application with AI capabilities, we are ready to bring your vision to life.
              </p>

              <div className="d-flex flex-column gap-4 font-mono small">
                <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 shadow-sm border border-light">
                  <i className="bi bi-envelope-at-fill text-primary fs-3" />
                  <div>
                    <div className="text-muted">DIRECT INQUIRIES:</div>
                    <div className="fw-bold text-heading">{SITE_CONFIG.email}</div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 shadow-sm border border-light">
                  <i className="bi bi-telephone-fill text-primary fs-3" />
                  <div>
                    <div className="text-muted">CALL US DIRECTLY:</div>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="fw-bold text-heading text-decoration-none"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 shadow-sm border border-light">
                  <i className="bi bi-geo-alt-fill text-secondary fs-3" />
                  <div>
                    <div className="text-muted">CREATIVE DESIGN LAB:</div>
                    <div className="fw-bold text-heading">{SITE_CONFIG.labLocations}</div>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 shadow-sm border border-light">
                  <i className="bi bi-clock-history text-success fs-3" />
                  <div>
                    <div className="text-muted">AVERAGE RESPONSE TIME:</div>
                    <div className="fw-bold text-success">{SITE_CONFIG.responseTime}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-reveal="zoom-in">
              <HomeConsultForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

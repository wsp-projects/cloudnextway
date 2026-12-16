import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: `Services & Tech Capabilities | ${SITE_CONFIG.fullName}`,
  description:
    "Explore our full services: HTML5, CSS3, SCSS, WordPress, PHP, React, Next.js, WooCommerce, AI Technology, Photoshop, Illustrator, and Figma.",
};

const SERVICE_PILLARS = [
  {
    delay: 0,
    iconBox: "service-icon-box indigo mb-4",
    icon: "bi-filetype-html fs-2",
    title: "HTML5 & CSS3 Architecture",
    description:
      "Semantic, ultra-accessible, and SEO-optimized HTML5 paired with modern CSS3 (Flexbox, CSS Grid, container queries, and CSS variables) for flawless cross-browser rendering.",
    badges: ["Semantic Tags", "W3C Compliant", "CSS Grid", "ARIA Accessible"],
  },
  {
    delay: 100,
    iconBox: "service-icon-box pink mb-4",
    icon: "bi-filetype-sass fs-2",
    title: "SCSS / Sass Preprocessing",
    description:
      "Scalable modular stylesheet architectures (7-1 pattern) featuring nested styling, reusable mixins, dynamic color functions, and lightning-fast compile times.",
    badges: ["SCSS 7-1", "Mixins & Functions", "Theme Variables", "Zero CSS Bloat"],
  },
  {
    delay: 200,
    iconBox: "service-icon-box cyan mb-4",
    icon: "bi-lightning-charge-fill fs-2",
    title: "React & Next.js 15",
    description:
      "Modern frontend web applications built with React 18 hooks, Server Components, Next.js App Router, server-side rendering (SSR), and automated static generation (SSG).",
    badges: ["React Hooks", "Next.js 15 SSR", "App Router", "Vercel Edge"],
  },
  {
    delay: 0,
    iconBox: "service-icon-box indigo mb-4",
    icon: "bi-wordpress fs-2",
    title: "WordPress Custom Themes",
    description:
      "Hand-coded WordPress themes and plugins built specifically for your business. Clean Gutenberg block integration, Advanced Custom Fields (ACF Pro), and blazing page speeds.",
    badges: ["Custom Themes", "Gutenberg Blocks", "ACF Pro", "Security Hardened"],
  },
  {
    delay: 100,
    iconBox: "service-icon-box purple mb-4",
    icon: "bi-filetype-php fs-2",
    title: "PHP 8.3 & Backend APIs",
    description:
      "Robust server-side development with modern object-oriented PHP 8, RESTful API design, database querying with MySQL/PostgreSQL, and secure payment integrations.",
    badges: ["PHP 8.3 Strict", "REST API", "MySQL / PDO", "JWT & OAuth"],
  },
  {
    delay: 200,
    iconBox: "service-icon-box pink mb-4",
    icon: "bi-bag-check-fill fs-2",
    title: "WooCommerce Digital Stores",
    description:
      "High-converting digital storefronts with seamless multi-currency support, custom product configurators, 1-click checkout funnels, and automated inventory sync.",
    badges: ["WooCommerce", "Stripe & PayPal", "AJAX Cart", "Conversion Funnels"],
  },
  {
    delay: 0,
    iconBox: "service-icon-box emerald mb-4",
    icon: "bi-robot fs-2",
    title: "AI Technology & Smart UX",
    description:
      "Supercharge your website with generative AI: AI chatbots trained on your business docs, smart auto-translation, AI-powered product recommenders, and automated SEO copy generation.",
    badges: ["OpenAI & Claude APIs", "Trained Chatbots", "Smart Search", "AI Automation"],
  },
  {
    delay: 100,
    iconBox: "service-icon-box cyan mb-4",
    icon: "bi-bezier2 fs-2",
    title: "Figma UI/UX & Design Systems",
    description:
      "Pixel-perfect wireframes, interactive high-fidelity prototypes, design token libraries, and responsive mobile/desktop screen layouts crafted with Figma auto-layout.",
    badges: [
      "Figma Auto-Layout",
      "Design Tokens",
      "Interactive Prototypes",
      "Design Systems",
    ],
  },
];

export default function ServicesPage() {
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
            <div className="hero-pill-badge mb-3">OUR EXPERTISE &amp; SERVICES</div>
            <h1 className="display-3 fw-bold mb-4">
              Complete Web Design, Engineering &amp; Creative AI
            </h1>
            <p className="text-muted fs-4">
              Every project is custom-designed and engineered to perfection across all 12 core disciplines.
            </p>
          </div>
        </div>
      </section>

      {/* Service Pillars */}
      <section className="py-5">
        <div className="container-fluid px-lg-5">
          <div className="row g-4">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="col-lg-4 col-md-6"
                data-reveal="fade-up"
                data-delay={pillar.delay}
              >
                <div className="card-tilt-3d p-4 p-xl-5 h-100">
                  <div className={pillar.iconBox}>
                    <i className={`bi ${pillar.icon}`} />
                  </div>
                  <h3 className="h4 fw-bold mb-3">{pillar.title}</h3>
                  <p className="text-muted small mb-4">{pillar.description}</p>
                  <div className="pt-3 border-top border-light">
                    {pillar.badges.map((badge) => (
                      <span key={badge} className="tech-spec-badge">
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            {/* Service 9: Adobe Photoshop & Illustrator */}
            <div className="col-lg-4 col-md-6" data-reveal="fade-up" data-delay="200">
              <div className="card-tilt-3d p-4 p-xl-5 h-100">
                <div className="service-icon-box amber mb-4">
                  <i className="bi bi-palette-fill fs-2" />
                </div>
                <h3 className="h4 fw-bold mb-3">Adobe Photoshop &amp; Illustrator</h3>
                <p className="text-muted small mb-4">
                  Custom vector brand marks and illustrations created in{" "}
                  <strong>Adobe Illustrator</strong>, alongside high-end photo editing, retouching, and marketing banners in <strong>Adobe Photoshop</strong>.
                </p>
                <div className="pt-3 border-top border-light">
                  <span className="tech-spec-badge">Adobe Illustrator</span>
                  <span className="tech-spec-badge">Adobe Photoshop</span>
                  <span className="tech-spec-badge">Vector Branding</span>
                  <span className="tech-spec-badge">High-Res Assets</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 bg-subtle text-center border-top border-light">
        <div className="container px-lg-5 py-5" data-reveal="zoom-in">
          <h2 className="display-4 fw-bold mb-3">Have a Project in Mind?</h2>
          <p className="text-muted fs-5 mb-4">
            Get in touch with our team for a free design audit and technical blueprint.
          </p>
          <Link href="/contact" className="btn btn-primary-gradient btn-lg px-5 py-3">
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}

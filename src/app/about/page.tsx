import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/siteConfig";

export const metadata: Metadata = {
  title: `About Us | ${SITE_CONFIG.fullName}`,
  description:
    "Meet the creative minds behind LuminaCraft Digital Studio: UI/UX designers, WordPress developers, React engineers, and AI specialists.",
};

const TEAM_MEMBERS = [
  {
    name: "Chloe Vance",
    role: "Principal UI/UX & Creative Director",
    roleClass: "text-primary font-mono small mb-3",
    borderClass: "border-primary",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    bio: "Master of Figma design systems, Adobe Illustrator vector branding, and user-centric conversion psychology. Over a decade of luxury brand experience.",
    delay: 0,
  },
  {
    name: "Lucas Chen",
    role: "Lead Full-Stack & Next.js Architect",
    roleClass: "text-secondary font-mono small mb-3",
    borderClass: "border-secondary",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "Specializes in React, Next.js Server Components, custom SCSS architectures, and generative AI API integrations with sub-second page performance.",
    delay: 150,
  },
  {
    name: "Sarah Miller",
    role: "Senior WordPress & WooCommerce Engineer",
    roleClass: "text-success font-mono small mb-3",
    borderClass: "border-success",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    bio: "Expert in custom PHP 8 development, high-throughput WooCommerce setups, custom Gutenberg block crafting, and payment gateway security.",
    delay: 300,
  },
];

export default function AboutPage() {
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
            <div className="hero-pill-badge mb-3">OUR PHILOSOPHY</div>
            <h1 className="display-3 fw-bold mb-4">
              Bridging Intuitive Design &amp; Uncompromising Code
            </h1>
            <p className="text-muted fs-4">
              We believe great digital products require harmony between visual craftsmanship in Figma and robust, future-proof code in Next.js, WordPress, and AI systems.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-5">
        <div className="container-fluid px-lg-5">
          <div className="text-center max-w-750 mx-auto mb-5" data-reveal="fade-up">
            <div className="hero-pill-badge mb-3">LEADERSHIP &amp; CRAFTSMEN</div>
            <h2 className="display-4 fw-bold mb-3">Meet The Creative Engineers</h2>
            <p className="text-muted fs-5">
              A tight-knit collective of seasoned UI/UX designers, frontend architects, and backend engineers.
            </p>
          </div>

          <div className="row g-4">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="col-lg-4 col-md-6"
                data-reveal="fade-up"
                data-delay={member.delay}
              >
                <div className="card-tilt-3d p-4 text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className={`rounded-circle border border-3 ${member.borderClass} mb-4`}
                    style={{ width: 140, height: 140, objectFit: "cover" }}
                    loading="lazy"
                  />
                  <h4 className="fw-bold text-heading mb-1">{member.name}</h4>
                  <div className={member.roleClass}>{member.role}</div>
                  <p className="text-muted small">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Values Grid */}
      <section className="py-5 bg-subtle border-top border-light">
        <div className="container-fluid px-lg-5">
          <div className="row g-4 text-center">
            <div className="col-md-4" data-reveal="fade-up">
              <div className="glass-panel-bright p-4">
                <i className="bi bi-gem text-primary fs-1 mb-3" />
                <h5 className="fw-bold text-heading">Pixel Perfection</h5>
                <p className="text-muted small mb-0">
                  Every screen is designed with intentional typography, micro-interactions, and golden ratio proportions.
                </p>
              </div>
            </div>
            <div className="col-md-4" data-reveal="fade-up" data-delay="150">
              <div className="glass-panel-bright p-4">
                <i className="bi bi-speedometer2 text-secondary fs-1 mb-3" />
                <h5 className="fw-bold text-heading">Unrivaled Page Speed</h5>
                <p className="text-muted small mb-0">
                  We obsess over Core Web Vitals, achieving 95-100 scores through clean code and modern Next.js caching.
                </p>
              </div>
            </div>
            <div className="col-md-4" data-reveal="fade-up" data-delay="300">
              <div className="glass-panel-bright p-4">
                <i className="bi bi-code-square text-success fs-1 mb-3" />
                <h5 className="fw-bold text-heading">Bespoke Clean Code</h5>
                <p className="text-muted small mb-0">
                  Zero page builders, zero bloated plugins. Only pure, maintainable, hand-crafted code that scales effortlessly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

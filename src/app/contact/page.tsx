import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/siteConfig";
import { ContactPageForm } from "@/components/ContactPageForm";

export const metadata: Metadata = {
  title: `Contact Us & Start a Project | ${SITE_CONFIG.fullName}`,
  description:
    "Reach out to Cloud Next Way Studio for web design, Next.js apps, WooCommerce stores, and AI technology integrations.",
};

export default function ContactPage() {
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
            <div className="hero-pill-badge mb-3">GET IN TOUCH</div>
            <h1 className="display-3 fw-bold mb-4">Start Your Digital Transformation</h1>
            <p className="text-muted fs-4">
              Tell us about your project vision, timeline, and goals. We reply with a detailed proposal, scope breakdown, and wireframe concept within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-5">
        <div className="container-fluid px-lg-5">
          <div className="row g-5">
            <div className="col-lg-5" data-reveal="slide-right">
              <div className="card-tilt-3d p-4 p-md-5 h-100 bg-white">
                <h3 className="fw-bold text-heading mb-4">Direct Communication</h3>

                <div className="d-flex flex-column gap-4 font-mono small mb-5">
                  <div className="p-3 bg-light rounded-3 border border-light">
                    <div className="text-primary fw-bold mb-1">
                      <i className="bi bi-envelope-at-fill me-2" />
                      EMAIL US
                    </div>
                    <div className="text-heading">{SITE_CONFIG.email}</div>
                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                      Average reply: &lt; 4 hours
                    </div>
                  </div>

                  <div className="p-3 bg-light rounded-3 border border-light">
                    <div className="text-primary fw-bold mb-1">
                      <i className="bi bi-telephone-fill me-2" />
                      CALL US
                    </div>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="text-heading text-decoration-none"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                      Mon - Fri &bull; Direct studio line
                    </div>
                  </div>

                  <div className="p-3 bg-light rounded-3 border border-light">
                    <div className="text-secondary fw-bold mb-1">
                      <i className="bi bi-geo-alt-fill me-2" />
                      DESIGN HUBS
                    </div>
                    <div className="text-heading">{SITE_CONFIG.hubs}</div>
                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                      Collaborating globally
                    </div>
                  </div>

                  <div className="p-3 bg-light rounded-3 border border-light">
                    <div className="text-success fw-bold mb-1">
                      <i className="bi bi-calendar-check-fill me-2" />
                      KICKOFF AVAILABILITY
                    </div>
                    <div className="text-heading">New Sprints Open Every Monday</div>
                    <div className="text-muted" style={{ fontSize: "0.8rem" }}>
                      Dedicated 2-week to 6-week sprints
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-3 bg-primary bg-opacity-10 border border-primary font-mono small">
                  <div className="text-primary fw-bold mb-2">💡 WHAT HAPPENS NEXT?</div>
                  <ol className="ps-3 mb-0 text-muted" style={{ lineHeight: 1.8 }}>
                    <li>We review your goals &amp; brand assets.</li>
                    <li>We schedule an intro Zoom discovery call.</li>
                    <li>You receive a fixed-price proposal &amp; timeline.</li>
                  </ol>
                </div>
              </div>
            </div>

            <div className="col-lg-7" data-reveal="zoom-in">
              <ContactPageForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

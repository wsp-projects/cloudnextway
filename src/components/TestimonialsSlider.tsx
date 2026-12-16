"use client";

import { useState } from "react";

interface Testimonial {
  name: string;
  role: string;
  roleClass: string;
  badge: string;
  avatar: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Claire DuPont",
    role: "Founder & CEO • Maison Élysée Paris",
    roleClass: "text-primary font-mono small",
    badge: "VERIFIED WOOCOMMERCE",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    quote:
      "\"LuminaCraft designed our complete brand system in Figma and built a custom WordPress WooCommerce store with clean PHP and SCSS. Our conversion rate increased by 42% in the very first month, and the mobile performance is sensational.\"",
  },
  {
    name: "Julian Meyer",
    role: "Head of Product • Synapse AI Labs",
    roleClass: "text-secondary font-mono small",
    badge: "NEXT.JS 15 + AI",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    quote:
      "\"Their mastery of React, Next.js, and generative AI APIs allowed us to ship an ultra-responsive web application in less than four weeks. Clean code, perfect typography, and flawless responsiveness.\"",
  },
];

export function TestimonialsSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const active = TESTIMONIALS[currentSlide];

  return (
    <section className="py-5 my-5">
      <div className="container-fluid px-lg-5">
        <div
          className="d-flex justify-content-between align-items-end mb-5 flex-wrap gap-3"
          data-reveal="fade-up"
        >
          <div>
            <div className="hero-pill-badge mb-2">CLIENT VERIFICATION</div>
            <h2 className="display-4 fw-bold mb-0">What Our Partners Say</h2>
          </div>
          <div className="d-flex gap-2">
            <button
              id="slidePrev"
              type="button"
              className="btn btn-secondary-light px-3 py-2"
              aria-label="Previous review"
              onClick={prevSlide}
              suppressHydrationWarning
            >
              <i className="bi bi-chevron-left" />
            </button>
            <button
              id="slideNext"
              type="button"
              className="btn btn-secondary-light px-3 py-2"
              aria-label="Next review"
              onClick={nextSlide}
              suppressHydrationWarning
            >
              <i className="bi bi-chevron-right" />
            </button>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col-xl-10">
            <div
              className="bright-testimonial-slide bright-testimonial-card"
              style={{ transition: "all 0.35s ease" }}
            >
              <div className="d-flex flex-column flex-md-row align-items-md-center gap-4 mb-4">
                <img
                  src={active.avatar}
                  alt={active.name}
                  className="client-avatar-bright"
                  loading="lazy"
                />
                <div>
                  <h4 className="fw-bold text-heading mb-1">{active.name}</h4>
                  <div className={active.roleClass}>{active.role}</div>
                </div>
                <div className="ms-md-auto text-warning fs-5">
                  ★★★★★{" "}
                  <span className="badge bg-light text-dark font-mono ms-2">
                    {active.badge}
                  </span>
                </div>
              </div>
              <p className="fs-4 text-heading fst-italic mb-0">{active.quote}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

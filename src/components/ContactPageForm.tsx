"use client";

import { useState, FormEvent } from "react";
import { submitContactInquiry } from "@/lib/submitContact";

export function ContactPageForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setSubmitting(true);
    setSubmitted(false);
    setErrorMessage(null);

    const result = await submitContactInquiry({
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      service: String(formData.get("service") || ""),
      timeline: String(formData.get("timeline") || ""),
      message: String(formData.get("message") || ""),
      source: "Contact Page Form",
    });

    setSubmitting(false);

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setSubmitted(true);
    form.reset();
  };

  return (
    <div className="card-tilt-3d p-4 p-md-5 shadow-lg bg-white">
      <h3 className="fw-bold text-heading mb-2">Send Us a Message</h3>
      <p className="text-muted small mb-4">
        Fill out the form below to receive a personalized quote.
      </p>

      <form id="brightPageContactForm" onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              NAME *
            </label>
            <input
              type="text"
              name="name"
              className="form-control p-3 border-light font-mono"
              placeholder="Alex Morgan"
              required
              suppressHydrationWarning
            />
          </div>
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              WORK EMAIL *
            </label>
            <input
              type="email"
              name="email"
              className="form-control p-3 border-light font-mono"
              placeholder="alex@company.com"
              required
              suppressHydrationWarning
            />
          </div>
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              DESIRED PLATFORM
            </label>
            <select
              name="service"
              className="form-select p-3 border-light font-mono"
              suppressHydrationWarning
            >
              <option>React &amp; Next.js 15 Web Application</option>
              <option>WordPress &amp; WooCommerce E-Commerce</option>
              <option>HTML5, CSS3 &amp; SCSS Custom Site</option>
              <option>Figma UI/UX &amp; Graphic Design Only</option>
              <option>AI Technology &amp; Smart UX Integration</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              PROJECT TIMELINE
            </label>
            <select
              name="timeline"
              className="form-select p-3 border-light font-mono"
              suppressHydrationWarning
            >
              <option>Urgent (&lt; 2-3 Weeks)</option>
              <option>Standard (4-6 Weeks)</option>
              <option>Flexible / Planning Phase</option>
            </select>
          </div>
          <div className="col-12">
            <label className="form-label text-heading small font-mono fw-bold">
              PROJECT OVERVIEW *
            </label>
            <textarea
              name="message"
              className="form-control p-3 border-light font-mono"
              rows={5}
              placeholder="Tell us about your brand, requirements, design inspirations, or technical challenges..."
              required
              suppressHydrationWarning
            />
          </div>
          <div className="col-12 mt-4">
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary-gradient w-100 py-3 fs-5"
              suppressHydrationWarning
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Sending Inquiry...
                </>
              ) : (
                <>
                  Send Inquiry <i className="bi bi-send-fill ms-2" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {errorMessage && (
        <div className="alert alert-danger border-0 shadow-sm p-4 rounded-4 mt-4 font-mono small">
          {errorMessage}
        </div>
      )}

      {submitted && (
        <div id="contactStatusAlert" className="mt-4">
          <div className="alert alert-success border-0 shadow-sm p-4 rounded-4 bg-emerald-subtle text-emerald-emphasis font-mono">
            <strong>✓ INQUIRY DISPATCHED:</strong> Thank you! We have received your message and will reply within 4 hours.
          </div>
        </div>
      )}
    </div>
  );
}

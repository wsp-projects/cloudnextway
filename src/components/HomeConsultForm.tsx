"use client";

import { useState, FormEvent } from "react";
import { submitContactInquiry } from "@/lib/submitContact";

export function HomeConsultForm() {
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
      budget: String(formData.get("budget") || ""),
      message: String(formData.get("message") || ""),
      source: "Home Consultation Form",
    });

    setSubmitting(false);

    if (!result.ok) {
      setErrorMessage(result.error);
      return;
    }

    setSubmitted(true);
    form.reset();

    window.setTimeout(() => {
      setSubmitted(false);
    }, 6000);
  };

  return (
    <div className="card-tilt-3d p-4 p-md-5 shadow-lg bg-white">
      <h3 className="fw-bold text-heading mb-2">
        Request Custom Proposal &amp; Figma Draft
      </h3>
      <p className="text-muted small mb-4">
        Tell us about your project timeline and preferred tech stack.
      </p>

      <form id="brightConsultForm" onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              YOUR NAME *
            </label>
            <input
              type="text"
              name="name"
              className="form-control p-3 border-light font-mono"
              placeholder="Emma Watson"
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
              placeholder="emma@company.com"
              required
              suppressHydrationWarning
            />
          </div>
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              SERVICES NEEDED *
            </label>
            <select
              name="service"
              className="form-select p-3 border-light font-mono"
              defaultValue=""
              required
              suppressHydrationWarning
            >
              <option value="" disabled>
                Select Primary Requirement...
              </option>
              <option>Complete Website Design &amp; Development</option>
              <option>React &amp; Next.js Web Application</option>
              <option>WordPress &amp; WooCommerce E-Commerce</option>
              <option>AI Technology Integration &amp; Chatbots</option>
              <option>Graphic Design: Figma, Photoshop &amp; Illustrator</option>
              <option>HTML5, CSS3 &amp; SCSS Frontend Overhaul</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label text-heading small font-mono fw-bold">
              ESTIMATED BUDGET
            </label>
            <select
              name="budget"
              className="form-select p-3 border-light font-mono"
              suppressHydrationWarning
            >
              <option>$3,000 - $6,000</option>
              <option>$6,000 - $15,000</option>
              <option>$15,000 - $35,000+</option>
            </select>
          </div>
          <div className="col-12">
            <label className="form-label text-heading small font-mono fw-bold">
              PROJECT DETAILS &amp; GOALS
            </label>
            <textarea
              name="message"
              className="form-control p-3 border-light font-mono"
              rows={4}
              placeholder="Briefly describe your business, existing site (if any), and desired milestones..."
              suppressHydrationWarning
            />
          </div>
          <div className="col-12 mt-4">
            <button
              type="submit"
              disabled={submitting}
              suppressHydrationWarning
              className={`btn ${
                submitted ? "btn-success" : "btn-primary-gradient"
              } w-100 py-3 fs-5`}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Preparing Proposal...
                </>
              ) : submitted ? (
                "✓ Proposal Dispatched!"
              ) : (
                <>
                  Submit Project Inquiry <i className="bi bi-send-fill ms-2" />
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {errorMessage && (
        <div className="alert alert-danger border-0 shadow-sm p-4 rounded-4 mt-3 font-mono small">
          {errorMessage}
        </div>
      )}

      {submitted && (
        <div id="brightFormFeedback">
          <div className="alert alert-success border-0 shadow-sm p-4 rounded-4 mt-3 bg-emerald-subtle text-emerald-emphasis">
            <h5 className="fw-bold mb-1">🎉 Project Inquiry Received!</h5>
            <p className="mb-0 small">
              Our Senior Design &amp; Full-Stack Architect will review your requirements and deliver a customized Figma wireframe &amp; tech breakdown within 24 hours.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

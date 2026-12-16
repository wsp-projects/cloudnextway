"use client";

import { useState } from "react";

type FilterCategory = "all" | "nextjs" | "wordpress" | "design";

interface ProjectItem {
  id: string;
  category: Exclude<FilterCategory, "all">;
  image: string;
  imageAlt: string;
  badgeText: string;
  badgeClass: string;
  badgeStyle?: React.CSSProperties;
  subLabel: string;
  titleHome: string;
  titleProjects: string;
  descHome: string;
  descProjects: string;
  tagsHome: string[];
  tagsProjects: string[];
  delay?: number;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "aurametric",
    category: "nextjs",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Next.js SaaS Analytics Platform",
    badgeText: "NEXT.JS 15 • REACT • SCSS",
    badgeClass: "badge bg-primary bg-opacity-10 text-primary font-mono",
    subLabel: "SAAS ANALYTICS",
    titleHome: "AuraMetric Enterprise Marketing Suite",
    titleProjects: "AuraMetric Enterprise Marketing Suite",
    descHome:
      "Full design overhaul in Figma translated to a high-speed Next.js app with responsive SCSS layout, real-time data charts, and integrated AI reporting insights.",
    descProjects:
      "Modern SaaS landing page and interactive web application built with Next.js 15 App Router, React Server Components, and modular SCSS styles. Features real-time AI analytics insights and custom interactive graphs.",
    tagsHome: ["React 18", "Next.js App Router", "SCSS Modules", "Figma"],
    tagsProjects: ["Next.js 15", "React 18", "SCSS", "Figma UI"],
  },
  {
    id: "maison-elysee",
    category: "wordpress",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    imageAlt: "WooCommerce Luxury Fashion Brand",
    badgeText: "WORDPRESS • WOOCOMMERCE • PHP",
    badgeClass: "badge bg-purple bg-opacity-10 font-mono",
    badgeStyle: { color: "#96588A" },
    subLabel: "E-COMMERCE STORE",
    titleHome: "Maison Élysée Haute Horlogerie",
    titleProjects: "Maison Élysée Haute Horlogerie",
    descHome:
      "Bespoke WordPress theme coded from ground up with clean PHP 8.3 and WooCommerce. Features instant AJAX filtering, customized Stripe checkout, and automated currency conversion.",
    descProjects:
      "Custom WordPress & WooCommerce luxury e-commerce experience designed in Figma and developed with PHP 8.3 and SCSS. Delivers seamless multi-currency checkout, dynamic product customizer, and 99/100 mobile Google PageSpeed score.",
    tagsHome: ["WordPress", "WooCommerce", "PHP 8.3", "Adobe Photoshop"],
    tagsProjects: ["WordPress", "WooCommerce", "PHP 8.3", "Photoshop CC"],
    delay: 150,
  },
  {
    id: "synapse-ai",
    category: "nextjs",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    imageAlt: "AI Copywriting Studio",
    badgeText: "AI TECHNOLOGY • REACT",
    badgeClass: "badge bg-secondary bg-opacity-10 text-secondary font-mono",
    subLabel: "GENERATIVE AI",
    titleHome: "SynapseAI Generative Content Studio",
    titleProjects: "SynapseAI Generative Content Platform",
    descHome:
      "Designed branding and UI in Figma and Illustrator, engineered a React web interface connected to LLM APIs with real-time text streaming and responsive preview panels.",
    descProjects:
      "Designed brand identity in Adobe Illustrator and built an AI-powered copywriting workspace with React hooks, real-time streaming output, customizable templates, and responsive dashboard.",
    tagsHome: ["AI Integration", "React Hooks", "Illustrator Vector", "HTML5/SCSS"],
    tagsProjects: ["AI Integration", "React Hooks", "HTML5 / SCSS", "Illustrator Vector"],
  },
  {
    id: "solaria",
    category: "design",
    image:
      "https://images.unsplash.com/photo-1542744094-3a31727221eb?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Figma Design System",
    badgeText: "FIGMA • PHOTOSHOP • ILLUSTRATOR",
    badgeClass: "badge bg-warning bg-opacity-10 text-dark font-mono",
    subLabel: "BRAND IDENTITY & UI",
    titleHome: "Solaria Clean Energy Brand & Portal",
    titleProjects: "Solaria Clean Energy Brand & Design System",
    descHome:
      "Complete brand identity crafted with Adobe Illustrator vectors, custom Photoshop image retouching, and an extensive 200+ component design library in Figma.",
    descProjects:
      "Comprehensive design system engineered in Figma with auto-layout components, color tokens, and vector icon sets created in Adobe Illustrator, alongside marketing imagery retouched in Photoshop.",
    tagsHome: ["Figma Auto-Layout", "Adobe Illustrator", "Photoshop CC", "Brand Guidelines"],
    tagsProjects: ["Figma Pro", "Illustrator", "Photoshop CC", "Design Tokens"],
    delay: 150,
  },
];

const FILTERS: Array<{ key: FilterCategory; label: string }> = [
  { key: "all", label: "All Projects" },
  { key: "nextjs", label: "Next.js & React" },
  { key: "wordpress", label: "WordPress & WooCommerce" },
  { key: "design", label: "Figma & Graphic" },
];

export function PortfolioSection({ variant = "home" }: { variant?: "home" | "projects" }) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const filterButtons = (
    <div className={`d-flex gap-2 flex-wrap${variant === "projects" ? " justify-content-center mb-5" : ""}`}>
      {FILTERS.map((filter) => (
        <button
          key={filter.key}
          type="button"
          className={`btn btn-secondary-light project-filter-btn${activeFilter === filter.key ? " active" : ""}`}
          onClick={() => setActiveFilter(filter.key)}
          suppressHydrationWarning
        >
          {filter.label}
        </button>
      ))}
    </div>
  );

  return (
    <section
      id={variant === "home" ? "portfolio" : undefined}
      className={
        variant === "home"
          ? "py-5 bg-subtle border-top border-bottom border-light"
          : "py-5"
      }
    >
      <div className="container-fluid px-lg-5">
        {variant === "home" ? (
          <div
            className="d-flex justify-content-between align-items-end mb-5 flex-wrap gap-3"
            data-reveal="fade-up"
          >
            <div>
              <div className="hero-pill-badge mb-2">CURATED WORK</div>
              <h2 className="display-4 fw-bold mb-0">Featured Client Case Studies</h2>
            </div>
            {filterButtons}
          </div>
        ) : (
          <div data-reveal="fade-up">{filterButtons}</div>
        )}

        <div className="row g-4">
          {filteredProjects.map((project) => {
            const title = variant === "home" ? project.titleHome : project.titleProjects;
            const desc = variant === "home" ? project.descHome : project.descProjects;
            const tags = variant === "home" ? project.tagsHome : project.tagsProjects;

            return (
              <div
                key={project.id}
                className="col-lg-6 portfolio-project-item"
                data-category={project.category}
                data-reveal="fade-up"
                data-delay={project.delay ?? 0}
              >
                <div className="card-tilt-3d p-4 h-100">
                  <div className="ratio ratio-16x9 rounded-3 overflow-hidden mb-4 border border-light">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      className="w-100 h-100 object-fit-cover"
                      loading="lazy"
                    />
                  </div>

                  {variant === "home" ? (
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className={project.badgeClass} style={project.badgeStyle}>
                        {project.badgeText}
                      </span>
                      <span className="text-muted small font-mono">{project.subLabel}</span>
                    </div>
                  ) : (
                    <span
                      className={`${project.badgeClass} mb-2`}
                      style={project.badgeStyle}
                    >
                      {project.badgeText}
                    </span>
                  )}

                  <h3 className="h3 fw-bold text-heading mb-2">{title}</h3>
                  <p className={`text-muted small ${variant === "home" ? "mb-3" : "mb-4"}`}>
                    {desc}
                  </p>
                  <div className="d-flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span key={tag} className="tech-spec-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

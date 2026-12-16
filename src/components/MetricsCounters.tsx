"use client";

import { useEffect, useRef } from "react";

interface MetricItem {
  icon: string;
  colorClass: string;
  label: string;
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  description: string;
  delay: number;
}

const METRICS: MetricItem[] = [
  {
    icon: "bi-speedometer text-primary",
    colorClass: "text-primary",
    label: "GOOGLE PAGESPEED",
    target: 99,
    suffix: "/100",
    description:
      "Average mobile & desktop performance score across our Next.js and WordPress builds.",
    delay: 0,
  },
  {
    icon: "bi-award-fill text-secondary",
    colorClass: "text-secondary",
    label: "PROJECTS DELIVERED",
    target: 280,
    suffix: "+",
    description:
      "Custom websites, online stores, web apps, and design systems launched globally.",
    delay: 150,
  },
  {
    icon: "bi-cart-check-fill text-success",
    colorClass: "text-success",
    label: "E-COMMERCE GMV",
    target: 48,
    prefix: "$",
    suffix: "M+",
    description:
      "Annual transactional revenue generated through our WooCommerce & headless stores.",
    delay: 300,
  },
  {
    icon: "bi-heart-fill text-warning",
    colorClass: "text-warning",
    label: "CLIENT SATISFACTION",
    target: 99.4,
    decimals: 1,
    suffix: "%",
    description:
      "Long-term partnerships and 5-star verified reviews from founders & marketing teams.",
    delay: 450,
  },
];

export function MetricsCounters() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const counters = container.querySelectorAll<HTMLElement>(".counter-val");
    const rafIds: number[] = [];

    const animateCounter = (el: HTMLElement) => {
      const target = parseFloat(el.getAttribute("data-target") || "0");
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 2000;
      const startTime = performance.now();

      const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

      const update = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentVal = easeOutCubic(progress) * target;

        el.innerText = prefix + currentVal.toFixed(decimals) + suffix;

        if (progress < 1) {
          const id = requestAnimationFrame(update);
          rafIds.push(id);
        } else {
          el.innerText = prefix + target.toFixed(decimals) + suffix;
        }
      };

      const id = requestAnimationFrame(update);
      rafIds.push(id);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target as HTMLElement);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));

    return () => {
      observer.disconnect();
      rafIds.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  return (
    <section className="stats-banner-bright" ref={containerRef}>
      <div className="container-fluid px-lg-5">
        <div className="row g-4 text-center text-sm-start">
          {METRICS.map((item) => (
            <div
              key={item.label}
              className="col-sm-6 col-lg-3"
              data-reveal="fade-up"
              data-delay={item.delay}
            >
              <div className="p-3">
                <div className="d-flex align-items-center gap-2 text-muted font-mono small mb-2">
                  <i className={`bi ${item.icon}`} />
                  <span>{item.label}</span>
                </div>
                <div
                  className={`counter-val ${item.colorClass}`}
                  data-target={item.target}
                  data-decimals={item.decimals ?? 0}
                  data-prefix={item.prefix ?? ""}
                  data-suffix={item.suffix ?? ""}
                >
                  0
                </div>
                <p className="text-muted small mb-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

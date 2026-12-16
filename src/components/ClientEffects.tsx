"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function ClientEffects() {
  const pathname = usePathname();
  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const cursorRingRef = useRef<HTMLDivElement | null>(null);

  // 1. Custom Magnetic Reactive Pastel Cursor (Desktop Only)
  useEffect(() => {
    const cursorDot = cursorDotRef.current;
    const cursorRing = cursorRingRef.current;

    if (!cursorDot || !cursorRing || window.innerWidth <= 991) {
      return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    };

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px)`;
      rafId = requestAnimationFrame(renderCursor);
    };

    window.addEventListener("mousemove", handleMouseMove);
    rafId = requestAnimationFrame(renderCursor);

    const onEnter = () => {
      cursorRing.classList.add("ring-hover");
      cursorDot.classList.add("dot-hover");
    };
    const onLeave = () => {
      cursorRing.classList.remove("ring-hover");
      cursorDot.classList.remove("dot-hover");
    };

    const hoverTargets = document.querySelectorAll(
      "a, button, .interactive-card, input, select, .tool-pill, .filter-btn"
    );
    hoverTargets.forEach((target) => {
      target.addEventListener("mouseenter", onEnter);
      target.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      hoverTargets.forEach((target) => {
        target.removeEventListener("mouseenter", onEnter);
        target.removeEventListener("mouseleave", onLeave);
      });
    };
  }, [pathname]);

  // 2. IntersectionObserver Scroll Reveal Engine
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const timers: number[] = [];

    if ("IntersectionObserver" in window) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              const delay = parseInt(target.getAttribute("data-delay") || "0", 10);
              const timerId = window.setTimeout(() => {
                target.classList.add("revealed");
              }, delay);
              timers.push(timerId);
              observer.unobserve(target);
            }
          });
        },
        {
          threshold: 0.15,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      revealElements.forEach((el) => revealObserver.observe(el));

      return () => {
        revealObserver.disconnect();
        timers.forEach((id) => window.clearTimeout(id));
      };
    } else {
      revealElements.forEach((el) => el.classList.add("revealed"));
    }
  }, [pathname]);

  // 3. 3D Card Tilt with Cursor Light Reflection
  useEffect(() => {
    const tiltCards = document.querySelectorAll<HTMLElement>(".card-tilt-3d");
    const cleanups: Array<() => void> = [];

    tiltCards.forEach((card) => {
      const handleMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        card.style.setProperty("--mouse-x", `${x}px`);
        card.style.setProperty("--mouse-y", `${y}px`);
      };

      const handleLeave = () => {
        card.style.transform =
          "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      };

      card.addEventListener("mousemove", handleMove);
      card.addEventListener("mouseleave", handleLeave);

      cleanups.push(() => {
        card.removeEventListener("mousemove", handleMove);
        card.removeEventListener("mouseleave", handleLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return (
    <>
      <div id="cursorDot" ref={cursorDotRef} />
      <div id="cursorRing" ref={cursorRingRef} />
    </>
  );
}

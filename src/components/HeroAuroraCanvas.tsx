"use client";

import { useEffect, useRef } from "react";

export function HeroAuroraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const mouse = { x: -1000, y: -1000, vx: 0, vy: 0, lastX: 0, lastY: 0 };

    const resize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };

    const orbs = [
      { x: 0.2, y: 0.3, radius: 260, color: "rgba(99, 102, 241, 0.16)", vx: 0.0008, vy: 0.0006 },
      { x: 0.75, y: 0.35, radius: 300, color: "rgba(236, 72, 153, 0.14)", vx: -0.0006, vy: 0.0009 },
      { x: 0.45, y: 0.7, radius: 280, color: "rgba(6, 182, 212, 0.15)", vx: 0.0007, vy: -0.0007 },
      { x: 0.85, y: 0.8, radius: 220, color: "rgba(245, 158, 11, 0.12)", vx: -0.0009, vy: -0.0005 },
      { x: 0.15, y: 0.75, radius: 240, color: "rgba(16, 185, 129, 0.13)", vx: 0.0005, vy: 0.0008 },
    ];

    let time = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.01;

      orbs.forEach((orb, i) => {
        orb.x += orb.vx + Math.sin(time + i) * 0.0004;
        orb.y += orb.vy + Math.cos(time + i * 1.5) * 0.0004;

        if (orb.x < 0.1 || orb.x > 0.9) orb.vx *= -1;
        if (orb.y < 0.1 || orb.y > 0.9) orb.vy *= -1;

        let orbX = orb.x * width;
        let orbY = orb.y * height;

        const dx = mouse.x - orbX;
        const dy = mouse.y - orbY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 320 && dist > 0) {
          const force = (320 - dist) / 320;
          orbX -= (dx / dist) * force * 35;
          orbY -= (dy / dist) * force * 35;
        }

        const gradient = ctx.createRadialGradient(orbX, orbY, 10, orbX, orbY, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.save();
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(orbX, orbY, orb.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      rafId = requestAnimationFrame(draw);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.vx = e.clientX - mouse.lastX;
      mouse.vy = e.clientY - mouse.lastY;
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.lastX = e.clientX;
      mouse.lastY = e.clientY;
    };

    const onMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    resize();
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return <canvas id="heroAuroraCanvas" ref={canvasRef} className="hero-aurora-canvas" />;
}

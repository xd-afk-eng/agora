"use client";

import { useEffect, useRef } from "react";

/**
 * 柔性粒子弥散场（确认审美：流场漂移 + 缓慢聚拢/弥散的呼吸感，绝不爆裂打碎）。
 * 明亮主题版：去掉 additive 'lighter'（亮底会白掉），改用冷墨灰半透明微粒，
 * 像美术馆里被光照亮的浮尘——轻、雅、不脏。轻量 2D canvas，DPR/离屏暂停/reduced-motion 降级。
 */
export default function ParticleField({
  className = "",
  density = 0.00011,
  tint = "70, 84, 110",
}: {
  className?: string;
  density?: number;
  tint?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let running = true;
    let t = 0;

    interface P {
      x: number;
      y: number;
      bx: number;
      by: number;
      r: number;
      a: number;
      sp: number;
      ph: number;
    }
    let pts: P[] = [];

    function seed() {
      const count = Math.min(140, Math.max(30, Math.floor(w * h * density)));
      pts = Array.from({ length: count }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return {
          x,
          y,
          bx: x,
          by: y,
          r: 0.5 + Math.random() * 1.7,
          a: 0.04 + Math.random() * 0.1,
          sp: 0.2 + Math.random() * 0.7,
          ph: Math.random() * Math.PI * 2,
        };
      });
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      canvas!.width = Math.floor(w * dpr);
      canvas!.height = Math.floor(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    }

    function frame(now: number) {
      if (!running) return;
      t = now * 0.001;
      ctx!.clearRect(0, 0, w, h);

      const breathe = 0.5 + 0.5 * Math.sin(t * 0.16);
      const cx = w * 0.5;
      const cy = h * 0.46;

      for (const p of pts) {
        const fx =
          Math.sin(p.by * 0.006 + t * 0.3 + p.ph) +
          Math.cos(p.bx * 0.004 - t * 0.22);
        const fy =
          Math.cos(p.bx * 0.006 - t * 0.26 + p.ph) +
          Math.sin(p.by * 0.005 + t * 0.2);
        p.bx += fx * p.sp * 0.22;
        p.by += fy * p.sp * 0.22;

        if (p.bx < -40) p.bx = w + 40;
        if (p.bx > w + 40) p.bx = -40;
        if (p.by < -40) p.by = h + 40;
        if (p.by > h + 40) p.by = -40;

        const tx = p.bx + (cx - p.bx) * 0.16 * breathe;
        const ty = p.by + (cy - p.by) * 0.16 * breathe;
        p.x += (tx - p.x) * 0.04;
        p.y += (ty - p.y) * 0.04;

        const tw = 0.6 + 0.4 * Math.sin(t * p.sp * 2 + p.ph);
        const alpha = p.a * tw * (0.55 + 0.45 * breathe);
        const rr = p.r * (1 + 0.3 * breathe);
        const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, rr * 6);
        g.addColorStop(0, `rgba(${tint}, ${alpha})`);
        g.addColorStop(1, `rgba(${tint}, 0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, rr * 6, 0, Math.PI * 2);
        ctx!.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    function drawStatic() {
      ctx!.clearRect(0, 0, w, h);
      for (const p of pts) {
        const g = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6);
        g.addColorStop(0, `rgba(${tint}, ${p.a})`);
        g.addColorStop(1, `rgba(${tint}, 0)`);
        ctx!.fillStyle = g;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) drawStatic();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      ([e]) => {
        const vis = e.isIntersecting;
        if (vis && !reduce && !running) {
          running = true;
          raf = requestAnimationFrame(frame);
        } else if (!vis) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    if (reduce) {
      running = false;
      drawStatic();
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [density, tint]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden
      style={{ display: "block", width: "100%", height: "100%" }}
    />
  );
}

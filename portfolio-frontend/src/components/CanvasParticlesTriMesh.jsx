import React, { useRef, useEffect } from "react";

export default function CanvasParticlesTriMesh({ enabled = true }) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const particlesRef = useRef([]);
  const frameRef = useRef(0);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { alpha: true });

    let DPR = Math.max(1, window.devicePixelRatio || 1);

    const SETTINGS = {
      minParticles: 30,
      maxParticles: 120,
      areaPerParticle: 42000,
      kNearest: 3,
      maxLinkDist: 160,
      nodeColor: "#f6fbff",
      lineColor: "#50e3ff",
      backgroundColor: "#06070a",
      baseSpeed: 1,
      driftStrength: 0.015,
      rotationStrength: 0.002,
      neighborCalcEveryNFrames: 3,
    };

    const rand = (min, max) => Math.random() * (max - min) + min;

    function resizeCanvas() {
const w = window.innerWidth;
      const h = window.innerHeight;
      DPR = Math.max(1, window.devicePixelRatio || 1);

      canvas.width = w * DPR;
      canvas.height = h * DPR;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const area = Math.max(300 * 300, w * h);
      let target = Math.round(area / SETTINGS.areaPerParticle);
      if (w < 768) target *= 0.45;

      target = Math.max(
        SETTINGS.minParticles,
        Math.min(SETTINGS.maxParticles, target)
      );

      while (particlesRef.current.length < target)
        particlesRef.current.push(createParticle(w, h));
      while (particlesRef.current.length > target)
        particlesRef.current.pop();
    }

    function createParticle(w, h) {
      return {
        x: rand(0, w),
        y: rand(0, h),
        angle: rand(0, Math.PI * 2),
        speed: rand(0.3, 1) * SETTINGS.baseSpeed,
        size: rand(1.2, 3.6),
        alpha: rand(0.6, 1),
        neighbors: [],
      };
    }

    function squaredDist(a, b) {
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      return dx * dx + dy * dy;
    }

    function computeNeighbors() {
      const p = particlesRef.current;
      for (let i = 0; i < p.length; i++) {
        const a = p[i];
        const list = [];
        for (let j = 0; j < p.length; j++) {
          if (i !== j) list.push([squaredDist(a, p[j]), j]);
        }
        list.sort((a, b) => a[0] - b[0]);
        a.neighbors = list.slice(0, SETTINGS.kNearest).map((i) => i[1]);
      }
    }

    function step() {
      frameRef.current++;

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const particles = particlesRef.current;

      ctx.fillStyle = SETTINGS.backgroundColor;
      ctx.fillRect(0, 0, w, h);

      // ===== AUTO MOTION =====
      for (const p of particles) {
        // smooth drifting force
        p.angle +=
          Math.sin(frameRef.current * 0.002 + p.x * 0.01) *
          SETTINGS.rotationStrength;

        const driftX =
          Math.cos(frameRef.current * 0.001 + p.y * 0.02) *
          SETTINGS.driftStrength;
        const driftY =
          Math.sin(frameRef.current * 0.001 + p.x * 0.02) *
          SETTINGS.driftStrength;

        p.x += Math.cos(p.angle) * p.speed + driftX;
        p.y += Math.sin(p.angle) * p.speed + driftY;

        // wrap-around
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;
      }

      if (frameRef.current % SETTINGS.neighborCalcEveryNFrames === 0) {
        computeNeighbors();
      }

      // ===== DRAW LINKS =====
      for (const a of particles) {
        for (const idx of a.neighbors) {
          const b = particles[idx];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d > SETTINGS.maxLinkDist) continue;

          const alpha = 0.2 * (1 - d / SETTINGS.maxLinkDist);

          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(80,227,255,${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      // ===== DRAW NODES =====
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246,251,255,${p.alpha})`;
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    }

    resizeCanvas();
    computeNeighbors();
    rafRef.current = requestAnimationFrame(step);

    window.addEventListener("resize", resizeCanvas);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}

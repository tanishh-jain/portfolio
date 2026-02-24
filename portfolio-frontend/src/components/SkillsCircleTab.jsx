import React, { useMemo, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skillsData } from "../data/resumeData";

/* ───────────────── CONFIG ───────────────── */
const CENTER_ANGLES = [-30, 60, 150, 240];
const ANGLE_SPREAD = 52;
const MIN_RADIUS = 24;
const MAX_RADIUS = 44;
const JITTER_DEG = 3.5;
const COLLISION_MIN_DIST = 3.4;

const PRIMARY_BLUE = "#3b82f6";
const PRIMARY_INDIGO = "#4f46e5";
const ACCENT_PURPLE = "#7c3aed";

const QUADRANT_THEMES = [
  { color: PRIMARY_BLUE, glow: "rgba(59,130,246,0.22)" },
  { color: PRIMARY_INDIGO, glow: "rgba(79,70,229,0.20)" },
  { color: ACCENT_PURPLE, glow: "rgba(124,58,237,0.22)" },
  { color: PRIMARY_BLUE, glow: "rgba(59,130,246,0.22)" },
];

/* ───────────────── UTILS ───────────────── */
const deg2rad = (d) => (d * Math.PI) / 180;

const polarToPercent = (angleDeg, radiusPercent, cx = 50, cy = 50) => {
  const a = deg2rad(angleDeg - 90);
  return {
    x: cx + Math.cos(a) * radiusPercent,
    y: cy + Math.sin(a) * radiusPercent,
  };
};

const seeded01 = (str = "") => {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return (h >>> 0) / 4294967295;
};

function resolveCollisions(nodes, minDist = COLLISION_MIN_DIST, iterations = 5) {
  for (let it = 0; it < iterations; it++) {
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        let d2 = dx * dx + dy * dy;
        if (d2 < 0.0001) {
          a.x += 0.05;
          a.y += 0.05;
          d2 = 0.0001;
        }
        const d = Math.sqrt(d2);
        const overlap = minDist - d;
        if (overlap > 0) {
          const shift = overlap * 0.5;
          const ux = dx / d;
          const uy = dy / d;
          a.x += ux * shift;
          a.y += uy * shift;
          b.x -= ux * shift;
          b.y -= uy * shift;
        }
      }
    }
  }
}

/* ───────────────── MAIN COMPONENT ───────────────── */
export default function SkillsHoloGalaxy({ data = skillsData }) {
  const categories = useMemo(() => {
    const keys = Object.keys(data || {});
    const preferred = ["Frontend", "Backend", "Tools", "Soft Skills"];
    return [...preferred.filter((k) => keys.includes(k)), ...keys].slice(0, 4);
  }, [data]);

  const quadData = useMemo(() => {
    return categories.map((cat, qi) => {
      const skills = data?.[cat] || [];
      const theme = QUADRANT_THEMES[qi] || QUADRANT_THEMES[0];
      const start = CENTER_ANGLES[qi] - ANGLE_SPREAD / 2;
      const step = ANGLE_SPREAD / Math.max(skills.length - 1, 1);

      const nodes = skills.map((s, idx) => {
        const seed = seeded01(`${cat}|${s.name}|${s.proficiency}`);
        const jitter = (seed - 0.5) * JITTER_DEG;
        const angle = start + step * idx + jitter;
        const prof = Math.min(100, Math.max(0, Number(s.proficiency || 50)));
        const radius = MIN_RADIUS + (prof / 100) * (MAX_RADIUS - MIN_RADIUS);
        const pos = polarToPercent(angle, radius);

        // keep inside safe padding (avoid exact edges)
        const clamp = (v, a = 6, b = 94) => Math.max(a, Math.min(b, v));

        return {
          ...s,
          category: cat,
          angle,
          radius,
          x: clamp(pos.x),
          y: clamp(pos.y),
          theme,
        };
      });

      resolveCollisions(nodes, COLLISION_MIN_DIST, 6);
      return { category: cat, nodes, theme };
    });
  }, [categories, data]);

  const overall = useMemo(() => {
    const all = Object.values(data || {}).flat();
    if (!all.length) return "—";
    return Math.round(
      all.reduce((s, n) => s + Number(n.proficiency || 50), 0) / all.length
    );
  }, [data]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {/* header */}
      <div className="text-center mb-5">
        <h2 className="text-xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
          Holographic Skill Galaxy
        </h2>
        <p className="text-slate-400 text-sm mt-1">
          Interactive skill visualization • hover icons (tap on mobile)
        </p>
      </div>

      {/* galaxy container: responsive max widths */}
      <div className="relative w-full max-w-[360px] sm:max-w-[480px] md:max-w-2xl mx-auto aspect-square rounded-2xl border border-white/5 shadow-xl overflow-hidden">
        {/* subtle radial lights */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(59,130,246,0.03),transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(124,58,237,0.02),transparent_60%)]" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative w-[92%] h-[92%] sm:w-[88%] sm:h-[88%] md:w-[86%] md:h-[86%]">
            {/* rings */}
            <div className="absolute inset-0 rounded-full border border-slate-700/10" />
            <div className="absolute inset-[14%] rounded-full border border-slate-700/8" />
            <div className="absolute inset-[28%] rounded-full border border-slate-700/6" />

            {/* core */}
            <div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center z-10"
              style={{
                width: "30%",
                height: "30%",
                background:
                  "radial-gradient(closest-side, rgba(59,130,246,0.02), transparent 75%)",
                border: "1px solid rgba(59,130,246,0.06)",
              }}
            >
              <div className="text-center">
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  Overall
                </div>
                <div className="text-2xl font-bold text-white">{overall}%</div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Skill Strength
                </div>
              </div>
            </div>

            {/* connection lines (svg) */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-20"
            >
              {quadData.flatMap((q) => q.nodes).map((n, i) => (
                <line
                  key={i}
                  x1="50"
                  y1="50"
                  x2={n.x}
                  y2={n.y}
                  stroke={n.theme.glow}
                  strokeWidth="0.55"
                  opacity="0.12"
                />
              ))}
            </svg>

            {/* nodes: icons instead of dots */}
            {quadData.map((q, qi) =>
              q.nodes.map((n, ni) => (
                <MemoSkillNode key={`${qi}-${ni}`} node={n} index={qi * 10 + ni} />
              ))
            )}

            {/* quadrant labels - hide on very small screens to avoid clutter */}
            <div className="absolute inset-0 pointer-events-none text-[10px] font-semibold tracking-wider text-slate-400 uppercase hidden sm:block">
              <div className="absolute top-2 left-1/2 -translate-x-1/2">{categories[0]}</div>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 rotate-90">{categories[1]}</div>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2">{categories[2]}</div>
              <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90">{categories[3]}</div>
            </div>
          </div>
        </div>
      </div>

      {/* summary (averages per quadrant) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 text-center">
        {quadData.map((q) => {
          const avg = q.nodes.length
            ? Math.round(q.nodes.reduce((s, n) => s + Number(n.proficiency || 50), 0) / q.nodes.length)
            : 0;
          return (
            <div key={q.category} className="bg-slate-900/30 backdrop-blur-sm p-3 rounded-lg border border-slate-700/20">
              <div className="text-xs text-slate-400">{q.category}</div>
              <div className="text-2xl font-bold text-white mt-0.5">{avg}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ───────────────── SKILL NODE (ICON + TOOLTIP) ───────────────── */
function SkillNode({ node, index }) {
  const [showLabel, setShowLabel] = useState(false);
  const hideTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  // detect touch devices (no-hover)
  const isTouchDevice =
    typeof window !== "undefined" && window.matchMedia && window.matchMedia("(hover: none)").matches;

  const left = `${node.x}%`;
  const top = `${node.y}%`;

  // render icon: support string emoji or React element, fallback to first-letter circle
  const IconRender = ({ icon }) => {
    if (!icon) {
      // fallback: first letter
      const letter = (node.name || "").charAt(0) || "•";
      return <span className="text-sm font-semibold">{letter}</span>;
    }
    // if icon is a string (emoji) render it
    if (typeof icon === "string") return <span className="text-base">{icon}</span>;
    // else assume it's a React component/element
    return <span className="flex items-center justify-center">{icon}</span>;
  };

  const handleTouch = (e) => {
    // show label briefly on touch
    e.stopPropagation();
    setShowLabel(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setShowLabel(false), 1400);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: (index % 10) * 0.02, type: "spring", stiffness: 120 }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left, top, zIndex: 30 }}
      >
        <div
          // focusable for keyboard users
          tabIndex={0}
          role="button"
          aria-label={`${node.name} ${node.proficiency ? `${node.proficiency}%` : ""}`}
          onMouseEnter={() => !isTouchDevice && setShowLabel(true)}
          onMouseLeave={() => !isTouchDevice && setShowLabel(false)}
          onFocus={() => setShowLabel(true)}
          onBlur={() => setShowLabel(false)}
          onTouchStart={handleTouch}
          className="relative flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-slate-900/70 border border-white/8 shadow-sm"
          style={{
            boxShadow: `0 0 10px ${node.theme?.glow || "rgba(0,0,0,0.06)"}`,
            color: node.theme?.color || "#fff",
            cursor: "default",
          }}
        >
          {/* icon */}
          <div className="pointer-events-none">
            <IconRender icon={node.icon} />
          </div>

          {/* tooltip (hover label) */}
          <AnimatePresence>
            {showLabel && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-black/85 text-white text-xs px-2 py-1 rounded-md border border-white/10 shadow-lg"
                style={{ zIndex: 60 }}
              >
                <div className="font-medium">{node.name}</div>
                {typeof node.proficiency !== "undefined" && (
                  <div className="text-[11px] text-slate-300 mt-0.5">{node.proficiency}%</div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  );
}

const MemoSkillNode = React.memo(SkillNode);

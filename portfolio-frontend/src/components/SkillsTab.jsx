// src/components/SkillsTab.jsx
import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SkillsCircleTab from "./SkillsCircleTab";
import { skillsData } from "../data/resumeData";
import CountUp from "react-countup";

/* ---------------- Category labels (fix raw keys) ---------------- */
const CATEGORY_LABELS = {
  Frontend: "Frontend",
  Backend: "Backend",
  Tools: "Tools",
  "Soft Skills": "Soft Skills",
  softSkills: "Soft Skills",
};

/* ---------------- Animations ---------------- */
const containerFade = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { staggerChildren: 0.04 } },
};

const cardPop = {
  hidden: { opacity: 0, y: 8, scale: 0.99 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 220, damping: 18 },
  },
};

/* ---------------- Constants ---------------- */
const CATEGORIES_PREFERRED = ["All", "Frontend", "Backend", "Tools", "Soft Skills"];

/* ---------------- Small helper components ---------------- */
function IconRenderer({ icon, name }) {
  if (!icon) {
    return <span className="text-sm font-semibold text-white/90">{name?.charAt(0) ?? "•"}</span>;
  }
  if (typeof icon === "string") {
    return <span className="text-2xl leading-none">{icon}</span>;
  }
  return <span className="text-xl leading-none">{icon}</span>;
}

function RadialProgress({ size = 56, percent = 75, stroke = 4, colorFrom = "#6366F1", colorTo = "#7C3AED" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = c * (1 - clamped / 100);
  const gradId = `grad-${size}-${Math.round(percent)}`;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Progress ${clamped}%`} style={{ width: "100%", height: "100%", display: "block" }}>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={colorFrom} />
          <stop offset="100%" stopColor={colorTo} />
        </linearGradient>
      </defs>

      <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} fill="none" />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        strokeWidth={stroke}
        fill="none"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c}
        style={{ transition: "stroke-dashoffset 0.9s ease-out", stroke: `url(#${gradId})`, strokeDashoffset: offset }}
      />
    </svg>
  );
}

export default function SkillsTab() {
  const allCategories = useMemo(() => {
    const keys = Object.keys(skillsData || {});
    const preferred = CATEGORIES_PREFERRED.filter((k) => k === "All" || keys.includes(k));
    const others = keys.filter((k) => !CATEGORIES_PREFERRED.includes(k));
    return Array.from(new Set([...preferred, ...others]));
  }, []);

  const [active, setActive] = useState(allCategories[0] || "All");

  const skillsFor = (cat) => {
    if (!skillsData) return [];
    if (cat === "All") {
      return Object.entries(skillsData).flatMap(([catName, arr]) =>
        (arr || []).map((s) => ({ ...s, __category: catName }))
      );
    }
    return (skillsData[cat] || []).map((s) => ({ ...s, __category: cat }));
  };

  const displayItems = useMemo(() => skillsFor(active), [active]);

  const average = useMemo(() => {
    if (!displayItems.length) return 0;
    return Math.round(displayItems.reduce((s, n) => s + Number(n.proficiency || 0), 0) / displayItems.length);
  }, [displayItems]);

  return (
    <section className="space-y-6 w-full">
      {/* Top: improved skills circle tab */}
      <SkillsCircleTab />

      {/* Keep inside-page width consistent with rest of app (do NOT use max-w-7xl here) */}
      <div className="w-full px-2 sm:px-4">
        {/* Categories bar moved to the top for better UX */}
        <div className="mb-4">
          <div className="flex items-center justify-between gap-3">
            <div className="overflow-x-auto w-full" style={{ WebkitOverflowScrolling: "touch" }}>
              <div className="flex gap-2 items-center whitespace-nowrap">
                {allCategories.map((c) => {
                  const label = CATEGORY_LABELS[c] || c;
                  const isActive = c === active;
                  return (
                    <button
                      key={c}
                      onClick={() => setActive(c)}
                      aria-pressed={isActive}
                      className={`px-3 py-1.5 rounded-full text-sm transition ${isActive ? "bg-indigo-600 text-white shadow" : "bg-white/5 text-gray-200 hover:bg-white/6"}`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Average box on the right (stays visible) */}
            <div className="hidden sm:block ml-4">
              <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center">
                <div className="text-xs text-slate-400">Average</div>
                <div className="text-lg font-bold text-white">
                  <CountUp end={average} duration={1.1} />%
                </div>
              </div>
            </div>
          </div>

          <p className="mt-2 text-xs text-slate-400">Tip: hover icons on desktop to reveal names. On mobile, tap icons.</p>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {active === "All" ? "All Skills" : CATEGORY_LABELS[active] || active}
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {active === "All"
                ? "A complete overview of all skill categories"
                : `Showing ${displayItems.length} ${displayItems.length === 1 ? "skill" : "skills"}`}
            </p>
          </div>

          {/* Mobile average box placed under header when categories are top */}
          <div className="sm:hidden w-full">
            <div className="mx-auto sm:mx-0 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-center w-full sm:w-auto max-w-xs">
              <div className="text-xs text-slate-400">Average</div>
              <div className="text-2xl font-bold text-white">
                <CountUp end={average} duration={1.1} />%
              </div>
            </div>
          </div>
        </div>

        {/* Soft Skills layout */}
        {active === "Soft Skills" && (
          <motion.div initial="hidden" animate="show" variants={containerFade} className="mb-6">
            <div
              className="
                    grid gap-3
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    xl:grid-cols-5
                  "
            >
              {displayItems.map((s) => (
                <motion.div
                  key={s.name}
                  variants={cardPop}
                  className="bg-gradient-to-br from-slate-800/60 to-slate-900/50 border border-white/6 rounded-xl p-3 flex items-center gap-3"
                >
                  <div className="flex-none">
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-white/4">
                      <IconRenderer icon={s.icon} name={s.name} />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-medium text-white truncate max-w-[140px]">{s.name}</div>
                      <div className="text-xs text-slate-300">{s.proficiency ?? ""}%</div>
                    </div>
                    {s.desc && <div className="text-xs text-slate-400 mt-1 line-clamp-2">{s.desc}</div>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Cards grid for All & other categories */}
        {active !== "Soft Skills" && (
          <motion.div initial="hidden" animate="show" variants={containerFade}>
            <div
              className="
                    grid gap-6
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-3
                    xl:grid-cols-4
                    2xl:grid-cols-5
                  "
            >
              <AnimatePresence>
                {displayItems.map((s) => (
                  <motion.article
                    key={s.__category ? `${s.__category}-${s.name}` : s.name}
                    layout
                    variants={cardPop}
                    initial="hidden"
                    animate="show"
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="bg-slate-900/35 border border-white/6 rounded-2xl p-3 sm:p-4 md:p-5 flex flex-col gap-3"
                    aria-roledescription="skill card"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="flex items-start sm:items-center gap-3">
                        {/* radial + icon */}
                        <div className="relative w-11 h-11 sm:w-14 sm:h-14 flex items-center justify-center">
                          {/* RadialProgress fills the parent container (100%) */}
                          <div className="absolute inset-0">
                            <RadialProgress size={56} percent={s.proficiency || 0} />
                          </div>

                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="w-9 h-9 rounded-full bg-slate-800/60 flex items-center justify-center">
                              <IconRenderer icon={s.icon} name={s.name} />
                            </div>
                          </div>
                        </div>

                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-white truncate max-w-[140px] sm:max-w-[180px]">{s.name}</div>
                          <div className="text-xs text-slate-400">{CATEGORY_LABELS[s.__category] || s.__category}</div>
                        </div>
                      </div>

                     
                    </div>

                    {s.desc && <p className="text-xs text-slate-400 line-clamp-3">{s.desc}</p>}

                    {/* footer tags */}
                    <div className="mt-auto flex flex-wrap gap-2">
                      <span className="text-xs text-slate-300 bg-white/3 px-2 py-1 rounded-md">{CATEGORY_LABELS[s.__category] || s.__category}</span>
                      <span className="text-xs bg-indigo-600/20 text-indigo-100 px-2 py-1 rounded-md">
                        {(s.proficiency || 0) >= 75 ? "Advanced" : (s.proficiency || 0) >= 45 ? "Intermediate" : "Beginner"}
                      </span>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

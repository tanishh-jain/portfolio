import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { achievementsData } from "../data/resumeData";
import { TrendingUp, Award } from "lucide-react";

// Recharts
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

/* ---------------- ANIMATIONS ---------------- */

const sectionFade = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const cardsWrapper = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardAnim = {
  hidden: { opacity: 0, y: 18, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

/* ---------------- COMPONENT ---------------- */

const AchievementsTab = () => {
  const graphData = useMemo(() => {
    return [...achievementsData]
      .filter((a) => a.year && typeof a.level === "number")
      .sort((a, b) => a.year - b.year)
      .map((a) => ({
        year: a.year,
        level: a.level,
        title: a.title || a.metric || "Achievement",
      }));
  }, []);

  return (
    <motion.section
      variants={sectionFade}
      initial="hidden"
      animate="visible"
      className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12"
    >
      {/* ---------------- HEADER ---------------- */}
      <motion.div variants={fadeUp} className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
          Impact & Achievements
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          A visual and measurable journey of growth, ownership, and execution.
        </p>
      </motion.div>

      {/* ---------------- INSIGHT STRIP ---------------- */}
      <motion.div
        variants={fadeUp}
        className="
          flex items-center justify-center gap-2
          text-xs sm:text-sm
          text-slate-300
        "
      >
        <TrendingUp className="text-indigo-400" size={16} />
        <span>Consistency beats experience over time.</span>
      </motion.div>

      {/* ---------------- GRAPH ---------------- */}
      <motion.div
        variants={fadeUp}
        className="
          bg-slate-900/40 backdrop-blur-xl
          border border-white/10 rounded-2xl
          p-4 sm:p-6 shadow-xl
        "
      >
        <h3 className="text-sm sm:text-base font-semibold text-white mb-4 text-center">
          Achievement Growth Timeline
        </h3>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={graphData}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.06)"
            />

            <XAxis
              dataKey="year"
              tick={{ fill: "#cbd5f5", fontSize: 11 }}
            />

            <YAxis
              domain={[0, 100]}
              tick={{ fill: "#cbd5f5", fontSize: 11 }}
            />

            <Tooltip
              contentStyle={{
                background: "rgba(15,23,42,0.95)",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "#fff",
              }}
              labelFormatter={(label) => `Year: ${label}`}
              formatter={(value, _, payload) => [
                `${value}%`,
                payload?.payload?.title,
              ]}
            />

            <defs>
              <linearGradient id="achievementGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="50%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
            </defs>

            <Line
              type="monotone"
              dataKey="level"
              stroke="url(#achievementGradient)"
              strokeWidth={2.5}
              dot={{ r: 4, fill: "#6366f1" }}
              activeDot={{ r: 6 }}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>

        <p className="mt-4 text-center text-xs text-slate-400 max-w-md mx-auto">
          Rising responsibility, deeper impact, and stronger execution.
        </p>
      </motion.div>

      {/* ---------------- ACHIEVEMENT CARDS ---------------- */}
      <motion.div
        variants={cardsWrapper}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="
          grid gap-4
          sm:grid-cols-2
          lg:grid-cols-3
        "
      >
        {achievementsData.map((item, index) => (
          <motion.div
            key={index}
            variants={cardAnim}
            whileHover={{ y: -6, scale: 1.02 }}
            className="
              relative overflow-hidden
              bg-slate-900/40 backdrop-blur-xl
              border border-white/10
              rounded-2xl p-5
              shadow-lg
              transition-all duration-300
            "
          >
            {/* Glow Effect */}
            <div className="
              absolute inset-0 opacity-0 hover:opacity-100
              bg-gradient-to-br from-indigo-500/10 to-purple-500/10
              transition-opacity duration-300
            " />

            {/* Content */}
            <div className="relative z-10 space-y-3">
              {/* Year */}
              {item.year && (
                <span className="
                  inline-flex items-center gap-1
                  text-xs font-semibold
                  text-indigo-400 bg-indigo-500/10
                  px-3 py-1 rounded-full
                ">
                  <Award size={12} />
                  {item.year}
                </span>
              )}

              {/* Title */}
              <h4 className="text-sm sm:text-base font-semibold text-white leading-snug">
                {item.title}
              </h4>

              {/* Description */}
              {item.description && (
                <p className="text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              )}

              {/* Metric */}
              {(item.metric || item.level) && (
                <div className="pt-2 flex items-center gap-2 text-sm font-medium text-cyan-400">
                  <TrendingUp size={16} />
                  <span>
                    {item.metric || `Impact Level: ${item.level}%`}
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};

export default AchievementsTab;

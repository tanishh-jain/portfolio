// src/components/AboutTab.js
import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import {ReactTyped} from "react-typed";
import { Code, Download, Check } from "lucide-react";
import Logo from "../assets/Tanish Jain (1).svg";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { Cloud, Hotel, Shirt, ExternalLink } from "lucide-react";

import CountUp from "react-countup";

import {
  educationData,
  certificationsData,
  summary,
  whatIDo,
  currentFocus,
  miniPortfolio,
  businesses,
  creativeSkills,
  stats,
  softSkills,
  languages,
} from "../data/resumeData";

/* ---------------- ANIMATIONS ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45 },
  },
};

const glass =
  "bg-black/30 backdrop-blur-[16px] border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.55)]";

/* ---------------- COMPONENT ---------------- */

export default function AboutTab() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate={controls}
      className="space-y-12 max-w-6xl mx-auto px-4"
    >
      {/* Hide horizontal scrollbar */}
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
      `}</style>

      {/* ================= HERO ================= */}
      <motion.div variants={fadeUp} className="text-center">
        <div className="relative inline-block mb-6">
          <motion.img
            src={Logo}
            alt="Tanish Jain"
            whileHover={{ scale: 1.06 }}
            className="
              w-44 h-44 md:w-56 md:h-56
              rounded-full object-cover object-[center_40%]
              border-[3px] border-white/20
              bg-[#0f172a]
              shadow-[0_0_45px_rgba(99,102,241,0.4)]
            "
          />

          <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-blue-500 to-indigo-600 p-3 rounded-full shadow-lg">
            <Code size={18} className="text-white" />
          </div>
        </div>

        <h1 className="text-2xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
          <ReactTyped
            strings={["I'm Tanish Jain – Full-Stack MERN Developer"]}
            typeSpeed={60}
            showCursor
          />
        </h1>

        <p className="text-gray-300 mt-2 max-w-xl mx-auto text-sm md:text-base">
          Founder @ MaSh Agency & MaSh Clothing • Developer • Designer
        </p>
      </motion.div>

      {/* ================= SUMMARY ================= */}
      <motion.section variants={fadeUp} className={`${glass} rounded-2xl p-6 md:p-8`}>
        <h2 className="text-2xl font-bold text-center text-gray-100">
          About Me
        </h2>

        <p className="text-gray-300 text-center mt-4 max-w-3xl mx-auto">
          {summary}
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a
            href="/Tanish_Jain_Resume.pdf"
            download
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg transition"
          >
            <div className="flex items-center gap-2">
              <Download size={18} /> Download Resume
            </div>
          </a>

          <button
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10 rounded-xl transition"
          >
            Contact Me
          </button>
        </div>
      </motion.section>

      {/* ================= WHAT I DO + METRICS ================= */}
      <motion.div variants={stagger} className="grid lg:grid-cols-2 gap-6">
        {/* WHAT I DO */}
        <motion.div variants={fadeUp} className={`${glass} rounded-xl p-6`}>
          <h3 className="text-lg font-semibold text-gray-100 mb-3">
            What I Do
          </h3>

          <ul className="space-y-2">
            {whatIDo.map((item, i) => (
              <li key={i} className="flex gap-2 text-gray-300 text-sm">
                <span className="h-2 w-2 mt-1 rounded-full bg-indigo-500" />
                {item}
              </li>
            ))}
          </ul>

          <h4 className="mt-4 font-medium text-gray-100">
            Current Focus
          </h4>
          <p className="text-sm text-gray-400 mt-1">{currentFocus}</p>
        </motion.div>

        {/* METRICS */}
        <motion.div variants={fadeUp} className={`${glass} rounded-xl p-6`}>
          <h3 className="text-lg font-semibold text-gray-100 mb-4">
            Key Metrics
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {stats.map((s, i) => {
              const data = [
                { value: s.percent || 100 },
                { value: 100 - (s.percent || 100) },
              ];

              return (
                <motion.div
                  key={i}
                  variants={scaleIn}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-3 text-center flex flex-col items-center"
                >
                  <div style={{ width: 90, height: 90 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={data}
                          innerRadius={28}
                          outerRadius={40}
                          startAngle={90}
                          endAngle={-270}
                          dataKey="value"
                        >
                          <Cell fill="#6366F1" />
                          <Cell fill="#1f2937" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <p className="text-gray-100 font-bold text-sm mt-3">
                    <CountUp end={parseInt(s.value, 10) || 0} duration={2} />
                    {s.suffix || ""}
                  </p>
                  <p className="text-gray-400 text-xs">{s.label}</p>
                </motion.div>
              );
            })}
          </div>

          <h4 className="mt-5 font-medium text-gray-100">Languages</h4>
          <div className="flex flex-wrap gap-2 mt-2">
            {languages.map((l, i) => (
              <span
                key={i}
                className="px-3 py-1 text-xs bg-white/5 text-gray-200 border border-white/10 rounded-full"
              >
                {l}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ================= PROJECT SNAPSHOT ================= */}
      {/* ================= PROJECT SNAPSHOT ================= */}
<motion.section variants={fadeUp}>
  <h3 className="text-xl font-semibold text-gray-100 mb-3">
    Project Snapshot
  </h3>

  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
    {/* ApniNoteBook */}
    <motion.a
      href="https://apninotebook.in"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6, scale: 1.02 }}
      className={`${glass} rounded-xl p-6 transition group`}
    >
      <div className="flex items-center justify-between">
        <div className="bg-indigo-500/20 text-indigo-400 p-3 rounded-xl">
          <Cloud size={26} />
        </div>
        <ExternalLink
          size={16}
          className="text-gray-500 group-hover:text-indigo-400 transition"
        />
      </div>

      <h4 className="text-gray-100 font-semibold mt-4">
        ApniNoteBook
      </h4>
      <p className="text-gray-400 text-sm mt-1">
        Cloud-based notes app with auth, real-time updates & premium features.
      </p>
    </motion.a>

    {/* Hotel Booking */}
    <motion.a
      href="https://luxurious-hotel-site.netlify.app"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6, scale: 1.02 }}
      className={`${glass} rounded-xl p-6 transition group`}
    >
      <div className="flex items-center justify-between">
        <div className="bg-emerald-500/20 text-emerald-400 p-3 rounded-xl">
          <Hotel size={26} />
        </div>
        <ExternalLink
          size={16}
          className="text-gray-500 group-hover:text-emerald-400 transition"
        />
      </div>

      <h4 className="text-gray-100 font-semibold mt-4">
        Hotel Booking UI
      </h4>
      <p className="text-gray-400 text-sm mt-1">
        Modern hotel booking interface with smooth UX and search flow.
      </p>
    </motion.a>

    {/* Mash Clothing */}
    <motion.a
      href="https://mydukaan.io/mashclothing"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -6, scale: 1.02 }}
      className={`${glass} rounded-xl p-6 transition group`}
    >
      <div className="flex items-center justify-between">
        <div className="bg-pink-500/20 text-pink-400 p-3 rounded-xl">
          <Shirt size={26} />
        </div>
        <ExternalLink
          size={16}
          className="text-gray-500 group-hover:text-pink-400 transition"
        />
      </div>

      <h4 className="text-gray-100 font-semibold mt-4">
        Mash Clothing
      </h4>
      <p className="text-gray-400 text-sm mt-1">
        Real-world clothing brand with online storefront and order handling.
      </p>
    </motion.a>
  </div>
</motion.section>


      {/* ================= EDUCATION & CERTIFICATIONS ================= */}
      <motion.div variants={stagger} className="grid lg:grid-cols-2 gap-6">
        <motion.div variants={fadeUp} className={`${glass} rounded-xl p-6`}>
          <h3 className="text-xl font-semibold text-gray-100 mb-4">
            Education
          </h3>

          {educationData.map((e, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:justify-between text-sm text-gray-300 mb-4"
            >
              <div className="sm:max-w-[70%]">
                <p className="font-medium text-gray-100">{e.degree}</p>
                <p className="text-xs text-gray-400">{e.institution}</p>
              </div>
              <p className="text-xs text-gray-400 mt-2 sm:mt-0">
                {e.duration}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className={`${glass} rounded-xl p-6`}>
          <h3 className="text-xl font-semibold text-gray-100">
            Certifications
          </h3>
          <p className="text-xs text-gray-400 mb-3">
            {certificationsData.length}+ Verified
          </p>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
            {certificationsData.map((c, i) => (
              <div key={i} className="border-b border-white/10 pb-2">
                <p className="text-gray-100 text-sm font-semibold">
                  {c.name}
                </p>
                <p className="text-xs text-gray-400">{c.issuer}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* ================= SOFT SKILLS ================= */}
      <motion.section variants={fadeUp}>
        <h3 className="text-xl font-semibold text-gray-100 mb-3">
          Soft Skills
        </h3>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
          {softSkills.map((s, i) => (
            <div
              key={i}
              className={`${glass} rounded-xl p-4 flex gap-3`}
            >
              <div className="bg-indigo-500/20 text-indigo-400 p-2 rounded-full">
                <Check size={16} />
              </div>
              <div>
                <p className="text-gray-100 text-sm font-semibold">
                  {s.title}
                </p>
                <p className="text-gray-400 text-xs">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </motion.div>
  );
}

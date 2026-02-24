// src/components/WorkItem.js
import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Sparkles, Code, Palette, Globe, DollarSign } from "lucide-react";

const WorkItem = React.memo(({ job, index }) => {
  // Icon mapping – kept your logic but with updated color scheme
  let ResponsibilityIcon = Sparkles;
  let iconColor = "text-indigo-400";

  if (job.title.includes("Web Developer") || job.title.includes("Front-End")) {
    ResponsibilityIcon = Code;
    iconColor = "text-cyan-400"; // cyan-blue for tech
  } else if (job.title.includes("Intern")) {
    ResponsibilityIcon = Briefcase;
    iconColor = "text-indigo-400";
  } else if (job.title.includes("Graphic") || job.title.includes("Designer") || job.title.includes("Content")) {
    ResponsibilityIcon = Palette;
    iconColor = "text-purple-400"; // purple for creative
  } else if (job.title.includes("Freelance")) {
    ResponsibilityIcon = Globe;
    iconColor = "text-violet-400";
  } else if (job.title.includes("Trader") || job.title.includes("Stock")) {
    ResponsibilityIcon = DollarSign;
    iconColor = "text-amber-400"; // amber/yellow for finance
  }

  // Timeline dot color – matches tab color better
  const dotGradient =
    job.type === "professional"
      ? "from-indigo-500 to-purple-600"
      : "from-purple-500 to-violet-600";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="relative pl-10 sm:pl-12 mb-10 last:mb-4 group"
    >
      {/* Timeline dot */}
      <div
        className={`absolute left-3 sm:left-4 top-2.5 w-5 h-5 rounded-full border-2 border-white/20 shadow-lg shadow-black/40 z-10
          bg-gradient-to-br ${dotGradient} group-hover:scale-110 transition-transform duration-300`}
      />

      {/* Connecting line (only visible on desktop, continues from ExperienceTab) */}
      <div className="absolute left-5 sm:left-6 top-7 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-white/10 to-transparent hidden md:block" />

      {/* Card */}
      <div
        className={`
          rounded-2xl p-5 sm:p-6 
          bg-black/20 backdrop-blur-xl 
          border border-white/8 
          shadow-xl shadow-black/30 
          hover:shadow-2xl hover:shadow-indigo-900/20 
          transition-all duration-300
          group-hover:border-indigo-500/30
        `}
      >
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="font-bold text-lg sm:text-xl text-white tracking-tight">
            {job.title}
          </h3>
          <span className="text-xs sm:text-sm font-medium text-indigo-300/90 bg-indigo-950/40 px-3 py-1 rounded-full whitespace-nowrap">
            {job.duration}
          </span>
        </div>

        {/* Company */}
        <p className="text-base font-medium text-slate-300 mb-5">
          {job.company}
        </p>

        {/* Responsibilities */}
        <ul className="space-y-3.5 text-sm text-slate-300/90">
          {job.responsibilities.map((resp, i) => (
            <li
              key={i}
              className="flex items-start group/item hover:text-white transition-colors duration-200"
            >
              <ResponsibilityIcon
                size={18}
                className={`mt-1 mr-3.5 flex-shrink-0 ${iconColor} opacity-80 group-hover/item:opacity-100 transition-opacity`}
              />
              <span className="leading-relaxed">{resp}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
});

export default WorkItem;
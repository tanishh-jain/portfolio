import React from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Github,
  Globe,
  Notebook,
  Calculator,
  Hotel,
  Dumbbell,
  Newspaper,
  Utensils,
  GraduationCap,
  Shirt,
  Code,
  Stethoscope,
  Sparkles,     // ⭐ for SellSnap (AI feel)
  Briefcase,    // ⭐ for Mash Agency (business/agency feel)
} from "lucide-react";

/* ================= ICON RESOLVER ================= */

const getProjectIcon = (project) => {
  const name = project.name.toLowerCase();
  const tech = project.tech.join(" ").toLowerCase();

  // ⭐ NEW PROJECTS
  if (name.includes("sellsnap")) return Sparkles;
  if (name.includes("agency")) return Briefcase;

  // EXISTING
  if (name.includes("note")) return Notebook;
  if (name.includes("clothing")) return Shirt;
  if (name.includes("hotel")) return Hotel;
  if (name.includes("calculator")) return Calculator;
  if (name.includes("gym")) return Dumbbell;
  if (name.includes("news")) return Newspaper;
  if (name.includes("restaurant") || name.includes("food")) return Utensils;
  if (name.includes("school")) return GraduationCap;
  if (name.includes("doctor")) return Stethoscope;

  if (tech.includes("react") || tech.includes("mern")) return Code;

  return null;
};

/* ================= ANIMATED TEXT ================= */

const AnimatedText = ({ text }) => (
  <motion.div
    initial={{ opacity: 0.6 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    className="
      text-xl md:text-2xl font-bold text-center
      bg-gradient-to-r from-indigo-400 via-cyan-400 to-purple-400
      bg-clip-text text-transparent
      tracking-wide px-4
    "
  >
    {text}
  </motion.div>
);

/* ================= PROJECT VISUAL ================= */

const ProjectVisual = ({ project }) => {
  const isApniNotebook =
    project.name.toLowerCase().includes("apninotebook");

  const Icon = getProjectIcon(project);

  return (
    <div className="relative aspect-video bg-black flex items-center justify-center">
      {/* 🔥 ONLY APNINOTEBOOK GETS IFRAME */}
      {isApniNotebook && project.live ? (
        <>
          <iframe
            src={project.live}
            title={project.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </>
      ) : Icon ? (
        <Icon
          size={72}
          className="
            text-indigo-400
            drop-shadow-[0_0_25px_rgba(99,102,241,0.7)]
          "
        />
      ) : (
        <AnimatedText text={project.name} />
      )}
    </div>
  );
};

/* ================= MAIN CARD ================= */

const ProjectCard = React.memo(({ project, index }) => {
  const isFeatured = project.featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: isFeatured ? 48 : 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: (project.priority ?? index) * 0.06,
        ease: "easeOut",
      }}
      className={`relative overflow-hidden ${
        isFeatured ? "col-span-full" : "rounded-xl"
      }`}
    >
      {isFeatured ? (
        /* ================= FEATURED ================= */
        <div className="
          rounded-2xl overflow-hidden
          bg-gradient-to-br from-indigo-950/40 to-purple-950/30
          border border-white/10
          backdrop-blur-xl
          shadow-xl shadow-black/30
        ">
          <ProjectVisual project={project} />

          <div className="p-6 md:p-8 grid md:grid-cols-2 gap-8">
            <div>
              <span className="text-indigo-400 text-xs font-semibold tracking-wide">
                FEATURED CASE STUDY
              </span>

              <h2 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-4">
                {project.name}
              </h2>

              <p className="text-slate-300 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3 py-1 rounded-full text-xs font-medium
                      bg-indigo-900/40 text-indigo-300
                      border border-indigo-500/30
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    px-5 py-2.5 rounded-lg
                    bg-gradient-to-r from-indigo-600 to-purple-600
                    text-white text-sm font-medium
                    hover:from-indigo-500 hover:to-purple-500
                    transition flex items-center gap-2
                  "
                >
                  <Globe size={16} />
                  Live Project
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    px-5 py-2.5 rounded-lg
                    border border-white/15
                    text-slate-200 text-sm
                    hover:bg-white/5 transition
                    flex items-center gap-2
                  "
                >
                  <Github size={16} />
                  Source Code
                </a>
              </div>
            </div>

            <div className="space-y-5 text-sm text-slate-300">
              <h4 className="text-white font-semibold mb-1">Impact</h4>
              <p className="flex items-center gap-2 text-cyan-400 font-medium">
                <BarChart3 size={15} />
                {project.impact}
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ================= NORMAL ================= */
        <div className="
          group rounded-xl overflow-hidden
          bg-black/20 backdrop-blur-xl
          border border-white/10
          shadow-lg shadow-black/30
          hover:shadow-xl hover:shadow-indigo-900/30
          hover:border-indigo-500/40
          transition-all duration-300
          h-full flex flex-col
        ">
          <ProjectVisual project={project} />

          <div className="p-4 sm:p-5 flex flex-col flex-grow">
            <h3 className="font-bold text-base sm:text-lg text-white mb-2">
              {project.name}
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-3 flex-grow">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 mb-4">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="
                    px-2.5 py-0.5 rounded-full text-[11px] font-medium
                    bg-indigo-950/40 text-indigo-300
                    border border-indigo-500/20
                  "
                >
                  {tech}
                </span>
              ))}
            </div>

            <p className="text-[11px] text-cyan-400 font-medium mb-4 flex items-center">
              <BarChart3 size={13} className="mr-1.5" />
              {project.impact}
            </p>

            <div className="flex gap-2 mt-auto">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex-1 py-2.5 px-4 rounded-lg
                  bg-gradient-to-r from-indigo-600 to-purple-600
                  hover:from-indigo-500 hover:to-purple-500
                  text-white font-medium text-sm
                  flex items-center justify-center gap-2
                "
              >
                <Globe size={14} />
                Live
              </a>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  py-2.5 px-4 rounded-lg
                  bg-white/5 hover:bg-white/10
                  text-slate-200 border border-white/10
                  flex items-center justify-center gap-2 text-sm
                "
              >
                <Github size={14} />
                Code
              </a>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
});

export default ProjectCard;

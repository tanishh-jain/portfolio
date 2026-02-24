// src/components/ProjectsTab.js
import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projectsData, contactInfo } from "../data/resumeData";

const ProjectsTab = () => {
  const [projectFilter, setProjectFilter] = useState("all");

  const filteredProjects = useMemo(
    () =>
      projectFilter === "all"
        ? projectsData
        : projectsData.filter((p) => p.tech.includes(projectFilter)),
    [projectFilter]
  );

  const variants = {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.35 }}
      className="
        space-y-8
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8
        bg-transparent
        py-6 md:py-8
      "
    >
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent tracking-tight">
          Featured Projects
        </h1>

        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Real-world impact through code. 
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
        <FilterButton
          active={projectFilter === "all"}
          onClick={() => setProjectFilter("all")}
        >
          All
        </FilterButton>

        {["React.js", "Node.js", "MongoDB"].map((tech) => (
          <FilterButton
            key={tech}
            active={projectFilter === tech}
            onClick={() => setProjectFilter(tech)}
          >
            {tech}
          </FilterButton>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id || index}
            project={project}
            index={index}
          />
        ))}
      </div>

      {/* Empty state */}
      {filteredProjects.length === 0 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-slate-400 py-8 text-sm"
        >
          No projects found for this filter.
        </motion.p>
      )}
    </motion.div>
  );
};

const FilterButton = ({ active, children, ...props }) => (
  <button
    {...props}
    className={`
      px-4 py-2 sm:px-5 sm:py-2.5
      rounded-lg font-medium text-xs sm:text-sm
      transition-all duration-300 border backdrop-blur-md
      ${
        active
          ? "bg-indigo-600/80 text-white border-indigo-400/40 shadow-md shadow-indigo-500/20"
          : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
      }
    `}
  >
    {children}
  </button>
);

export default ProjectsTab;

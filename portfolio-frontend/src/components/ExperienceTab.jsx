// src/components/ExperienceTab.js
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Sparkles } from "lucide-react";
import WorkItem from "./WorkItem";
import { experienceData } from "../data/resumeData";

const colorPalette = {
  professional: "#6366f1",
  personal: "#8b5cf6",
};

const ExperienceTab = () => {
  const [activeTab, setActiveTab] = useState("professional");

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const professionalExp = experienceData.filter((j) => j.type === "professional");
  const personalExp = experienceData.filter((j) => j.type === "personal");

  const currentExp = activeTab === "professional" ? professionalExp : personalExp;
  const tabColor = colorPalette[activeTab];

  const tabIcon =
    activeTab === "professional" ? (
      <Briefcase size={20} />
    ) : (
      <Sparkles size={20} />
    );

  const tabTitle =
    activeTab === "professional"
      ? "Professional Experience"
      : "Personal Ventures";

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, y: -16 }}
      variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      className="
        space-y-8
        max-w-7xl mx-auto
        px-4 sm:px-6 lg:px-8
        bg-transparent
        py-6 md:py-8
      "
    >
      {/* Header */}
      <motion.div
        variants={fadeUp}
        className="text-center border-b border-indigo-500/30 pb-4"
      >
        <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-2">
          Experience & Projects
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Professional roles and personal ventures driving innovation
        </p>
      </motion.div>

      {/* Tabs */}
      <motion.div
        variants={fadeUp}
        className="flex justify-center space-x-3"
      >
        <TabButton
          active={activeTab === "professional"}
          color="indigo"
          onClick={() => setActiveTab("professional")}
        >
          Professional
        </TabButton>

        <TabButton
          active={activeTab === "personal"}
          color="purple"
          onClick={() => setActiveTab("personal")}
        >
          Personal
        </TabButton>
      </motion.div>

      {/* Content */}
      <motion.div variants={fadeUp} className="space-y-6">
        <h2
          className="text-xl sm:text-2xl font-bold flex items-center justify-center gap-2 tracking-tight"
          style={{ color: tabColor }}
        >
          {tabIcon} {tabTitle}
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div
            className="absolute left-6 sm:left-7 top-0 bottom-0 w-0.5 hidden md:block"
            style={{
              background: `linear-gradient(to bottom, ${tabColor}70, transparent 12%, transparent 88%, ${tabColor}50)`,
            }}
          />

          {currentExp.map((job, index) => (
            <WorkItem key={`${job.title}-${index}`} job={job} index={index} />
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
};

const TabButton = ({ active, color, children, ...props }) => (
  <button
    {...props}
    className={`
      px-4 py-2.5 sm:px-5
      rounded-lg font-medium text-sm
      transition-all duration-300
      border backdrop-blur-sm
      ${
        active
          ? `bg-${color}-600/80 text-white border-${color}-400/30 shadow-md shadow-${color}-500/20`
          : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/10 hover:text-white"
      }
    `}
  >
    {children}
  </button>
);

export default ExperienceTab;

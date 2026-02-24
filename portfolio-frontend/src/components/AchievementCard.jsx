// src/components/AchievementCard.js
import React from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Star, Medal, Zap } from "lucide-react";

const AchievementCard = React.memo(({ achievement, index }) => {
  // Dynamic icon selection based on content
  const getIcon = () => {
    const text = (
      achievement.title ||
      achievement.metric ||
      achievement.desc ||
      ""
    ).toLowerCase();

    if (text.includes("award") || text.includes("winner") || text.includes("competition")) {
      return Trophy;
    }
    if (text.includes("cert") || text.includes("google") || text.includes("training")) {
      return Award;
    }
    if (text.includes("star") || text.includes("top") || text.includes("followers")) {
      return Star;
    }
    if (text.includes("medal") || text.includes("place")) {
      return Medal;
    }
    return Zap; // energetic fallback
  };

  const IconComponent = getIcon();

  // Get color from data or fallback
  const iconColor = achievement.iconColor || "#ffffff";
  const iconStrokeWidth = achievement.iconStrokeWidth || 1.8; // can be customized per achievement later

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.7,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-2xl overflow-hidden h-full"
    >
      <div
        className={`
          bg-gradient-to-b from-slate-950/60 to-black/40
          backdrop-blur-xl 
          border border-white/6 
          shadow-2xl shadow-black/40 
          group-hover:shadow-purple-900/25 group-hover:shadow-2xl
          group-hover:border-purple-500/20
          transition-all duration-400 ease-out
          rounded-2xl flex flex-col h-full relative
          before:absolute before:inset-0 before:rounded-2xl before:opacity-0 
          before:bg-gradient-to-br before:from-purple-600/10 before:to-cyan-500/10
          group-hover:before:opacity-100 before:transition-opacity before:duration-500
        `}
      >
        {/* Icon Badge Area */}
        <div className="relative pt-8 pb-5 flex justify-center">
          {/* Subtle animated background gradient */}
          <div
            className="
              absolute inset-0 bg-gradient-to-br from-purple-900/5 via-transparent to-cyan-900/5 
              opacity-40 group-hover:opacity-70 transition-opacity duration-500
            "
          />

          <div
            className={`
              relative z-10 w-20 h-20 rounded-full 
              bg-gradient-to-br from-indigo-900/30 to-purple-900/30 
              flex items-center justify-center 
              border border-indigo-400/20 
              backdrop-blur-lg shadow-xl shadow-purple-950/40
              group-hover:scale-110 group-hover:rotate-[8deg] group-hover:shadow-purple-700/40
              transition-all duration-400 ease-out
            `}
            aria-label="Achievement icon"
          >
            <IconComponent
              size={36}
              color={iconColor}
              strokeWidth={iconStrokeWidth}
              className="drop-shadow-md group-hover:drop-shadow-lg transition-all duration-300"
            />
          </div>
        </div>

        {/* Content */}
        <div className="px-6 pb-6 pt-2 flex flex-col flex-grow text-center">
          <h3
            className="
              font-extrabold text-2xl text-white 
              mb-3 tracking-tight leading-tight
              line-clamp-2
            "
          >
            {achievement.title || achievement.metric || "Milestone"}
          </h3>

          <div className="mb-4 space-y-1">
            <p className="text-indigo-300/90 font-medium text-base">
              {achievement.issuer ||
                achievement.organization ||
                achievement.company ||
                "Achievement"}
            </p>

            {(achievement.date || achievement.year) && (
              <p className="text-slate-400 text-sm">
                {achievement.date || achievement.year}
              </p>
            )}
          </div>

          <p className="text-slate-300/90 text-base leading-relaxed mb-6 flex-grow line-clamp-4">
            {achievement.description || achievement.desc || "No description available."}
          </p>

          {achievement.link && (
            <a
              href={achievement.link}
              target="_blank"
              rel="noopener noreferrer"
              className="
                mt-auto mx-auto px-6 py-2.5 
                bg-gradient-to-r from-indigo-600/20 to-purple-600/20
                hover:from-indigo-600/40 hover:to-purple-600/40
                border border-indigo-400/30 hover:border-indigo-400/50
                text-indigo-200 hover:text-white 
                font-medium text-sm rounded-xl
                transition-all duration-300 flex items-center gap-2
                shadow-sm hover:shadow-md hover:shadow-purple-900/30
              "
            >
              <span>View Proof →</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
});

export default AchievementCard;
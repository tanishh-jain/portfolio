import React from "react";
import { motion } from "framer-motion";

const SkillItem = ({ skill, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="p-4 border rounded-xl shadow-sm bg-white hover:shadow-md transition"
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl text-gray-700">{skill.icon}</span>
          <p className="font-semibold text-gray-900">{skill.name}</p>
        </div>
        <p className="text-xs font-bold text-gray-800">{skill.proficiency}%</p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.proficiency}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-2 rounded-full bg-black"
        />
      </div>
    </motion.div>
  );
};

export default SkillItem;

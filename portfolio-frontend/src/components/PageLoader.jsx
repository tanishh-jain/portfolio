import React from "react";
import { motion } from "framer-motion";
import Logo from "../assets/Favicon.png";

export default function PageLoader() {
  return (
    <motion.div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-[#020617]
      "
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {/* Glow background */}
      <motion.div
        className="absolute w-72 h-72 rounded-full bg-indigo-500/20 blur-3xl"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      {/* Logo */}
      <motion.img
        src={Logo}
        alt="TJ Loader"
        className="w-28 h-28 relative z-10"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{
          scale: [0.6, 1.1, 1],
          opacity: 1,
        }}
        transition={{
          duration: 1.4,
          ease: "easeOut",
        }}
      />

      {/* Text */}
      <motion.span
        className="absolute bottom-24 text-sm tracking-widest text-gray-400"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        Loading Experience…
      </motion.span>
    </motion.div>
  );
}

// src/App.js
import React, { useState, useRef, useCallback, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  User,
  Wrench,
  Briefcase,
  FolderOpen,
  FileText,
  Mail,
  Menu,
  X,
  Github,
  Linkedin,
  Instagram,
  Download,
  Globe,
  Code,
  Award,
  MapPin,
  Play,
  BarChart3,
  GraduationCap,
  Heart,
  Sparkles,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import CanvasParticlesTriMesh from "./components/CanvasParticlesTriMesh";
import PageLoader from "./components/PageLoader";
import Logo from "./assets/TJ Logo.svg";
import { navItems, contactInfo } from "./data/resumeData";

import AboutTab from "./components/AboutTab";
import SkillsTab from "./components/SkillsTab";
import ExperienceTab from "./components/ExperienceTab";
import ProjectsTab from "./components/ProjectsTab";
import AchievementsTab from "./components/AchievementsTab";
import ContactTab from "./components/ContactTab";

/* -------------------------------------------------
   ROUTE CONTENT
-------------------------------------------------- */
function RoutedContent({ setActiveTab }) {
  const location = useLocation();

  useEffect(() => {
    const path = location.pathname.replace("/", "") || "about";
    setActiveTab(path);
  }, [location.pathname, setActiveTab]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AboutTab />} />
        <Route path="/about" element={<AboutTab />} />
        <Route path="/skills" element={<SkillsTab />} />
        <Route path="/experience" element={<ExperienceTab />} />
        <Route path="/projects" element={<ProjectsTab />} />
        <Route path="/achievements" element={<AchievementsTab />} />
        <Route path="/contact" element={<ContactTab />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("about");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const mainRef = useRef(null);

  const { scrollYProgress } = useScroll({
    container: mainRef.current ? mainRef : undefined,
  });

  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.5], [0.1, 0.5]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  const toggleCollapse = useCallback(
    () => setSidebarCollapsed((prev) => !prev),
    []
  );

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <PageLoader key="loader" />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <div className="min-h-screen bg-transparent relative">
              <CanvasParticlesTriMesh enabled />

              <div style={{ position: "relative", zIndex: 10 }}>
                {/* Progress Bar */}
                <motion.div
                  className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-600 z-50 origin-left shadow-lg"
                  style={{ scaleX: progressScale }}
                />

                {/* Background Glow */}
                <motion.div
                  className="fixed inset-0 pointer-events-none z-5"
                  style={{ opacity: backgroundOpacity }}
                  animate={{ opacity: [0.1, 0.3, 0.1] }}
                  transition={{ duration: 5, repeat: Infinity }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/8 via-transparent to-indigo-500/8" />
                </motion.div>

                {/* MOBILE TOP BAR (ADDED – FIXES SMALL SCREEN ISSUE) */}
                <div className="md:hidden fixed top-0 left-0 right-0 z-50
                                bg-black/40 backdrop-blur-xl
                                border-b border-white/10
                                flex items-center justify-between px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img src={Logo} alt="Tanish Jain" className="w-9 h-9 rounded-full" />
                    <span className="font-semibold text-white">Tanish Jain</span>
                  </div>

                  <button
                    onClick={() => setIsMobileOpen(true)}
                    className="p-2 rounded-lg bg-white/10 text-white"
                  >
                    <Menu size={24} />
                  </button>
                </div>

                {/* Mobile Overlay */}
                <AnimatePresence>
                  {isMobileOpen && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
                      onClick={() => setIsMobileOpen(false)}
                    />
                  )}
                </AnimatePresence>

                <div className="flex h-screen overflow-hidden">
                  {/* SIDEBAR */}
                  <motion.aside
                    initial={false}
                    animate={{ width: sidebarCollapsed ? 64 : 256 }}
                    className={`
                      fixed top-0 left-0 h-full
                      bg-black/30 backdrop-blur-[16px]
                      border-r border-white/10
                      shadow-[0_0_30px_rgba(0,0,0,0.55)]
                      z-50 flex flex-col transition-all duration-500
                      ${
                        isMobileOpen
                          ? "translate-x-0"
                          : "-translate-x-full md:translate-x-0"
                      }
                    `}
                  >
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-white/3 via-transparent to-black/20" />

                    {/* Header */}
                    <div className="p-4 border-b border-white/10 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={Logo}
                          alt="Tanish Jain"
                          className="w-12 h-12 rounded-full border-2 border-white"
                        />
                        {!sidebarCollapsed && (
                          <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-indigo-500 bg-clip-text text-transparent">
                            Tanish Jain
                          </h1>
                        )}
                      </div>

                      {/* Close button (mobile only) */}
                      <button
                        onClick={() => setIsMobileOpen(false)}
                        className="md:hidden p-2 rounded-lg bg-white/10 text-white"
                      >
                        <X size={20} />
                      </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                      {navItems.map((item) => (
                        <NavLink
                          key={item.id}
                          to={`/${item.id === "about" ? "" : item.id}`}
                          onClick={() => setIsMobileOpen(false)}
                          className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all
                            ${
                              activeTab === item.id
                                ? "bg-gradient-to-r from-blue-500/70 to-indigo-600/70 text-white shadow-lg"
                                : "bg-white/5 text-gray-300 hover:bg-white/8"
                            }`}
                        >
                          {item.icon}
                          {!sidebarCollapsed && item.label}
                        </NavLink>
                      ))}
                    </nav>

                    {/* Social */}
                    <div className="p-4 border-t border-white/10 flex justify-center gap-4">
                      <a href={contactInfo.linkedin} target="_blank">
                        <Linkedin className="text-gray-200" />
                      </a>
                      <a href={contactInfo.github} target="_blank">
                        <Github className="text-gray-200" />
                      </a>
                      <a href={contactInfo.instagram} target="_blank">
                        <Instagram className="text-gray-200" />
                      </a>
                      <a href={contactInfo.whatsapp} target="_blank">
                        <FaWhatsapp size={25} className="text-gray-200" />
                      </a>
                    </div>
                  </motion.aside>

                  {/* MAIN CONTENT */}
                  <main
                    ref={mainRef}
                    className="flex-1 overflow-y-auto p-4 md:p-6 md:ml-[256px] mt-16 md:mt-0"
                  >
                    <div className="max-w-5xl mx-auto">
                      <RoutedContent setActiveTab={setActiveTab} />
                    </div>
                  </main>
                </div>

                {/* Resume Button */}
                <a
                  href="/Tanish_Jain_Resume.pdf"
                  download
                  className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-2xl z-40"
                >
                  <Download size={24} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Router>
  );
}

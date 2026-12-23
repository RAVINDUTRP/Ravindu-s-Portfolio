"use client"

import { useState } from "react";
import { Database, Cloud, Server, Code2, Layers, Cpu, Github, Settings, Send, Circle, BarChart2, PenTool, Brain, Smartphone, Terminal, MousePointer, FileCode, Palette, FileCode2, Braces, Coffee, DatabaseZap, Leaf, Route, Atom, Hexagon, Layout, Feather, GitBranch, Monitor, Bot } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import React from "react"; // Added missing import for React
import { motion } from "framer-motion";
import { useScrollAnimationFramer } from "@/hooks/use-scroll-animation";
import { useIsMobile } from "./ui/use-mobile";
import { ChevronDown } from "lucide-react";
import { FaJs, FaReact, FaNodeJs, FaPython, FaJava, FaGitAlt, FaGithub, FaHtml5, FaCss3Alt, FaBootstrap, FaPhp } from "react-icons/fa";
import { SiMysql, SiMongodb, SiSpringboot, SiExpress, SiOracle, SiKotlin, SiPostman, SiAndroidstudio, SiFigma, SiIntellijidea, SiJupyter, SiEclipseide } from "react-icons/si";

const SKILLS = [

  { name: "JavaScript", icon: <FaJs className="w-8 h-8 text-white" />, subtitle: "Programming Language", iconBg: "bg-gradient-to-br from-yellow-400 to-yellow-600", neonColor: "#facc15", bgHover: "hover:bg-yellow-900/40" },

  { name: "MySQL", icon: <SiMysql className="w-8 h-8 text-white" />, subtitle: "Database", iconBg: "bg-gradient-to-br from-blue-400 to-blue-700", neonColor: "#3b82f6", bgHover: "hover:bg-blue-900/40" },

  { name: "MongoDB", icon: <SiMongodb className="w-8 h-8 text-white" />, subtitle: "Database", iconBg: "bg-gradient-to-br from-green-500 to-green-700", neonColor: "#10b981", bgHover: "hover:bg-green-900/40" },

  { name: "Spring Boot", icon: <SiSpringboot className="w-8 h-8 text-white" />, subtitle: "Framework", iconBg: "bg-gradient-to-br from-green-500 to-lime-600", neonColor: "#84cc16", bgHover: "hover:bg-lime-900/40" },

  { name: "Express.js", icon: <SiExpress className="w-8 h-8 text-white" />, subtitle: "Framework", iconBg: "bg-gradient-to-br from-gray-700 to-black", neonColor: "#94a3b8", bgHover: "hover:bg-slate-800/70" },

  { name: "React", icon: <FaReact className="w-8 h-8 text-white" />, subtitle: "Library", iconBg: "bg-gradient-to-br from-sky-400 to-blue-500", neonColor: "#38bdf8", bgHover: "hover:bg-sky-900/40" },

  { name: "Node.js", icon: <FaNodeJs className="w-8 h-8 text-white" />, subtitle: "Runtime", iconBg: "bg-gradient-to-br from-green-400 to-emerald-500", neonColor: "#4ade80", bgHover: "hover:bg-green-900/40" },

  { name: "Python", icon: <FaPython className="w-8 h-8 text-white" />, subtitle: "Programming Language", iconBg: "bg-gradient-to-br from-yellow-400 to-yellow-600", neonColor: "#facc15", bgHover: "hover:bg-yellow-900/40" },

  { name: "Figma", icon: <SiFigma className="w-8 h-8 text-white" />, subtitle: "Design Tool", iconBg: "bg-gradient-to-br from-pink-400 to-purple-500", neonColor: "#e879f9", bgHover: "hover:bg-pink-900/40" },

];

// Add skill categories and percentages for the progress bar section
const SKILL_CARDS = [
  { name: "C", icon: <Code2 className="w-7 h-7" />, percent: 90, category: "Programming languages", color: "#4B8BBE" },
  { name: "C++", icon: <Code2 className="w-7 h-7" />, percent: 88, category: "Programming languages", color: "#00599C" },
  { name: "HTML5", icon: <FaHtml5 className="w-7 h-7" />, percent: 95, category: "Programming languages", color: "#E34F26" },
  { name: "CSS", icon: <FaCss3Alt className="w-7 h-7" />, percent: 92, category: "Programming languages", color: "#1572B6" },
  { name: "JavaScript", icon: <FaJs className="w-7 h-7" />, percent: 93, category: "Programming languages", color: "#F7DF1E" },
  { name: "PHP", icon: <FaPhp className="w-7 h-7" />, percent: 80, category: "Programming languages", color: "#777BB4" },
  { name: "SQL Database", icon: <Database className="w-7 h-7" />, percent: 85, category: "Database", color: "#003B57" },
  { name: "Java", icon: <FaJava className="w-7 h-7" />, percent: 87, category: "Programming languages", color: "#007396" },
  { name: "MySQL", icon: <SiMysql className="w-7 h-7" />, percent: 84, category: "Database", color: "#4479A1" },
  { name: "Oracle Database", icon: <SiOracle className="w-7 h-7" />, percent: 80, category: "Database", color: "#F80000" },
  { name: "MongoDB", icon: <SiMongodb className="w-7 h-7" />, percent: 82, category: "Database", color: "#47A248" },
  { name: "Spring Boot", icon: <SiSpringboot className="w-7 h-7" />, percent: 85, category: "Technologies & Frameworks", color: "#6DB33F" },
  { name: "Express.js", icon: <SiExpress className="w-7 h-7" />, percent: 80, category: "Technologies & Frameworks", color: "#000000" },
  { name: "React", icon: <FaReact className="w-7 h-7" />, percent: 95, category: "Technologies & Frameworks", color: "#61DAFB" },
  { name: "Node.js", icon: <FaNodeJs className="w-7 h-7" />, percent: 90, category: "Technologies & Frameworks", color: "#339933" },
  { name: "Bootstrap", icon: <FaBootstrap className="w-7 h-7" />, percent: 85, category: "Technologies & Frameworks", color: "#7952B3" },
  { name: "Kotlin", icon: <SiKotlin className="w-7 h-7" />, percent: 75, category: "Programming languages", color: "#A97BFF" },
  { name: "Python", icon: <FaPython className="w-7 h-7" />, percent: 85, category: "Programming languages", color: "#3776AB" },
  { name: "Git", icon: <FaGitAlt className="w-7 h-7" />, percent: 90, category: "Tools", color: "#F05032" },
  { name: "GitHub", icon: <FaGithub className="w-7 h-7" />, percent: 90, category: "Tools", color: "#181717" },
  { name: "VS Code", icon: <Monitor className="w-7 h-7" />, percent: 92, category: "Tools", color: "#007ACC" },
  { name: "Postman", icon: <SiPostman className="w-7 h-7" />, percent: 85, category: "Tools", color: "#FF6C37" },
  { name: "Eclipse", icon: <SiEclipseide className="w-7 h-7" />, percent: 80, category: "Tools", color: "#2C2255" },
  { name: "Android Studio", icon: <SiAndroidstudio className="w-7 h-7" />, percent: 80, category: "Tools", color: "#3DDC84" },
  { name: "R Studio", icon: <BarChart2 className="w-7 h-7" />, percent: 75, category: "Tools", color: "#276DC3" },
  { name: "Figma", icon: <SiFigma className="w-7 h-7" />, percent: 78, category: "Tools", color: "#A259FF" },
  { name: "IntelliJ IDEA", icon: <SiIntellijidea className="w-7 h-7" />, percent: 80, category: "Tools", color: "#000000" },
  { name: "Python IDLE", icon: <Terminal className="w-7 h-7" />, percent: 70, category: "Tools", color: "#FFD43B" },
  { name: "Cursor", icon: <Bot className="w-7 h-7" />, percent: 75, category: "Tools", color: "#5D3FD3" },
  { name: "Jupyter Notebook", icon: <SiJupyter className="w-7 h-7" />, percent: 85, category: "Tools", color: "#F37626" },
];

const CATEGORIES = [
  { label: "All", value: "all" },
  { label: "Programming languages", value: "Programming languages" },
  { label: "Technologies & Frameworks", value: "Technologies & Frameworks" },
  { label: "Database", value: "Database" },
  { label: "Tools", value: "Tools" },
];

export default function SkillsSection() {
  const { ref, isInView } = useScrollAnimationFramer();
  const isMobile = useIsMobile();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  // Duplicate skills for seamless infinite scroll
  const marqueeSkills = [...SKILLS, ...SKILLS];
  const [isPaused, setIsPaused] = useState(false);
  const [activeTab, setActiveTab] = useState("all");
  const [tabAnimKey, setTabAnimKey] = useState(0);
  const [showAllSkills, setShowAllSkills] = useState(false);

  function handleTabChange(value: string) {
    setActiveTab(value);
    setTabAnimKey((k) => k + 1); // force re-mount for animation
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        staggerChildren: 0.15,
        ease: "easeOut" as const
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  }

  const marqueeVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.92, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94] as const
      }
    }
  }

  return (
    <motion.section 
      ref={ref}
      id="skills-section"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="flex w-full flex-col items-center bg-transparent px-4 py-20 text-foreground dark:text-white"
    >
      <motion.div variants={itemVariants}>
        <h2 className="text-4xl md:text-5xl font-extrabold mb-2 text-center text-gray-900 dark:text-white">Skills & Technologies</h2>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 text-center">Technologies I work with</p>
      </motion.div>

      {/* Marquee Row (unchanged) */}
      <motion.div variants={marqueeVariants} className="w-full max-w-full overflow-hidden">
        <div
          className={`flex gap-8 py-6 w-max animate-marquee${isPaused ? ' paused-marquee' : ''}`}
          style={{ minWidth: "100%" }}
        >
          {marqueeSkills.map((skill, i) => (
            <motion.div
              key={i + skill.name}
              whileHover={{ 
                scale: 1.05,
                y: -4,
                boxShadow: `0 0 32px ${skill.neonColor}cc, 0 0 12px ${skill.neonColor}88, inset 0 1px 0 rgba(255,255,255,0.24)`,
                transition: { 
                  duration: 0.28,
                  ease: [0.25, 0.46, 0.45, 0.94] 
                }
              }}
              whileTap={{ 
                scale: 0.98,
                transition: { duration: 0.1 }
              }}
              className={`flex min-w-[300px] items-center gap-4 rounded-2xl bg-white/[0.06] px-8 py-6 backdrop-blur-xl transition-colors duration-300 ${i % 2 === 0 ? 'wave-up' : 'wave-down'} hover:z-10 ${skill.bgHover}`}
              style={{
                cursor: "pointer",
                boxShadow: `0 0 34px ${skill.neonColor}55, 0 0 12px ${skill.neonColor}33, 0 10px 24px rgba(0,0,0,0.18)`,
              }}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <div className={`rounded-xl ${skill.iconBg} p-3 flex items-center justify-center`}>
                {skill.icon}
              </div>
              <div>
                <div className="font-bold text-xl text-foreground">{skill.name}</div>
                <div className="text-sm text-muted-foreground">{skill.subtitle}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills Grid - Icon + Name only with See more/less */}
      <motion.div variants={itemVariants} className="w-full max-w-6xl mt-12">
        <Tabs defaultValue="all" onValueChange={handleTabChange}>
          {isMobile ? (
            <div className="w-full flex flex-col items-center mb-8 relative">
              {/* Overlay for blur/focus when dropdown is open */}
              {dropdownOpen && (
                <div
                  className="fixed inset-0 z-20 bg-background/60 backdrop-blur-sm transition-all"
                  onClick={() => setDropdownOpen(false)}
                  aria-label="Close category dropdown"
                />
              )}
              <button
                type="button"
                className="w-full max-w-sm flex items-center justify-between rounded-2xl px-4 py-3 text-base bg-white/85 dark:bg-slate-900/80 text-foreground border border-slate-200/80 dark:border-slate-700/80 shadow-lg backdrop-blur-md focus:outline-none focus:ring-2 focus:ring-blue-400/70 transition-all z-30"
                onClick={() => setDropdownOpen((open) => !open)}
              >
                <div className="flex flex-col items-start">
                  <span className="text-[11px] uppercase tracking-wider text-muted-foreground">Category</span>
                  <span className="font-semibold">{CATEGORIES.find(c => c.value === activeTab)?.label || 'Select'}</span>
                </div>
                <span className="ml-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700">
                  <ChevronDown className={`h-5 w-5 text-blue-600 dark:text-blue-400 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                </span>
              </button>
              {dropdownOpen && (
                <div className="absolute top-full mt-3 w-full max-w-sm bg-white/90 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-700/80 rounded-2xl shadow-xl backdrop-blur-md z-30 animate-fade-in p-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      className={`w-full text-left px-4 py-2.5 text-base font-medium rounded-xl transition-all ${activeTab === cat.value ? 'bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-md' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-foreground'}`}
                      onClick={() => { handleTabChange(cat.value); setDropdownOpen(false); }}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <TabsList className="flex flex-wrap gap-3 justify-center mb-8 bg-transparent p-1">
              {CATEGORIES.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  className="rounded-full border border-transparent px-5 py-1.5 text-sm font-medium transition-all duration-300 backdrop-blur-xl focus-visible:ring-2 focus-visible:ring-blue-300/60 focus-visible:ring-offset-2 data-[state=active]:border-blue-200/30 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-sky-400 data-[state=active]:text-white data-[state=active]:shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_20px_rgba(59,130,246,0.3)] data-[state=inactive]:border-white/10 data-[state=inactive]:bg-white/[0.06] data-[state=inactive]:text-slate-300 data-[state=inactive]:hover:border-white/25 data-[state=inactive]:hover:bg-white/[0.14] data-[state=inactive]:hover:text-white data-[state=inactive]:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_18px_rgba(255,255,255,0.08)]"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          )}
          {CATEGORIES.map((cat) => (
            <TabsContent key={cat.value} value={cat.value} className="w-full">
              <motion.div
                key={tabAnimKey + cat.value}
                id={`skills-grid-${cat.value}`}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 transition-all duration-500 animate-fade-in-scale"
              >
                {(showAllSkills
                  ? SKILL_CARDS.filter((s) => cat.value === "all" || s.category === cat.label)
                  : SKILL_CARDS.filter((s) => cat.value === "all" || s.category === cat.label).slice(0, 6)
                ).map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={cardVariants}
                    whileHover={{ scale: 1.04, y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    className="transition-transform duration-200"
                  >
                    <Card className="rounded-2xl border border-white/15 bg-white/[0.06] px-5 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_28px_rgba(0,0,0,0.18)] backdrop-blur-xl">
                      <div className="flex items-center gap-4">
                        <div
                          className="flex items-center justify-center rounded-xl shadow-sm"
                          style={{ width: 40, height: 40, background: skill.color }}
                        >
                          {skill.icon && (
                            <span className="text-white text-xl">{skill.icon}</span>
                          )}
                        </div>
                        <span className="font-semibold text-base text-foreground">{skill.name}</span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              {/* See more/less button for all screens */}
              {SKILL_CARDS.filter((s) => cat.value === "all" || s.category === cat.label).length > 6 && (
                <div className="flex justify-center mt-4">
                  {!showAllSkills ? (
                    <button
                      aria-expanded={showAllSkills}
                      aria-controls={`skills-grid-${cat.value}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-blue-200/35 bg-blue-500/20 px-6 py-2.5 text-sm font-semibold text-blue-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_8px_22px_rgba(37,99,235,0.2)] backdrop-blur-xl transition-all hover:border-blue-100/50 hover:bg-blue-500/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_10px_26px_rgba(37,99,235,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200/70 active:scale-[0.98]"
                      onClick={() => setShowAllSkills(true)}
                    >
                      See more
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <button
                      aria-expanded={showAllSkills}
                      aria-controls={`skills-grid-${cat.value}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-blue-200/35 bg-blue-500/20 px-6 py-2.5 text-sm font-semibold text-blue-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_8px_22px_rgba(37,99,235,0.2)] backdrop-blur-xl transition-all hover:border-blue-100/50 hover:bg-blue-500/30 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_10px_26px_rgba(37,99,235,0.26)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200/70 active:scale-[0.98]"
                      onClick={() => {
                        setShowAllSkills(false);
                        const section = document.getElementById('skills-section');
                        if (section) {
                          section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                        } else {
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                    >
                      See less
                      <ChevronDown className="h-4 w-4 rotate-180" aria-hidden="true" />
                    </button>
                  )}
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .paused-marquee {
          animation-play-state: paused !important;
        }
        .wave-up {
          transform: translateY(-18px);
        }
        .wave-down {
          transform: translateY(18px);
        }
      `}</style>
      <style jsx global>{`
        @keyframes fade-in-scale {
          0% { opacity: 0; transform: scale(0.95); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.5s cubic-bezier(0.4,0,0.2,1);
        }
        .scrollbar-hide {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none; /* Chrome, Safari, Opera */
        }
      `}</style>
      {/* Add fade-in animation for dropdown */}
      <style jsx global>{`
@keyframes fade-in {
  0% { opacity: 0; transform: translateY(-8px); }
  100% { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fade-in 0.18s cubic-bezier(0.4,0,0.2,1);
}
`}</style>
    </motion.section>
  );
}

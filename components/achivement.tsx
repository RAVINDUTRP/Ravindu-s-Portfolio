"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { Award, Trophy, GraduationCap, ExternalLink, X, Linkedin } from "lucide-react"

import { useScrollAnimationFramer } from "@/hooks/use-scroll-animation"

import Animated3DBackground from "@/components/animated-3d-background"

type Achievement = {
  title: string
  issuer: string
  year: string
  type: string
  credentialUrl?: string
  icon?: React.ComponentType<{ className?: string }>
  image?: string
}

const achievements: Achievement[] = [
  {
    title: "Amazon EC2 Basics",
    issuer: "AWS Training & Certification",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://skillbuilder.aws/learn/V59J92TZE2/amazon-ec2-basics/N1KVF1P1AV",
    icon: Award,
    image: "/assets/achivements/AWS1.png"
  },
  {
    title: "Introduction to the Basics of Azure Services",
    issuer: "Microsoft Certified ",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/31nbkWaha2b",
    icon: Award,
    image: "/assets/achivements/Ms2.png"
  },
  {
    title: "Azure Fundamentals",
    issuer: "Microsoft Certified ",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/sYm0STXe91b",
    icon: Award,
    image: "/assets/achivements/Ms1.png"
  },
  {
    title: "Introduction to Java Spring framework 101",
    issuer: "Simplilearn SkillUp",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/lF3877lk71b",
    icon: Award,
    image: "/assets/achivements/SkillUp5.png"
  },
  {
    title: "Introduction to MERN Stack",
    issuer: "Simplilearn SkillUp",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/BvaXVsseX1b",
    icon: Award,
    image: "/assets/achivements/SkillUp4.png"
  },
  {
    title: "Introduction to MEAN Stack",
    issuer: "Simplilearn SkillUp",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/JvYiR228W1b",
    icon: Award,
    image: "/assets/achivements/SkillUp3.png"
  },
  {
    title: "Introduction to Graphic Design; Basics of UI/UX",
    issuer: "Simplilearn SkillUp",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/S7k6zT44V1b",
    icon: Award,
    image: "/assets/achivements/SkillUp2.png"
  },
  {
    title: "Design Thinking for Beginners",
    issuer: "Simplilearn SkillUp",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://simpli-web.app.link/e/9Tb2Ubz7V1b",
    icon: Award,
    image: "/assets/achivements/SkillUp1.png"
  },
  {
    title: "Python for Beginners",
    issuer: "Centre for Open & Distance Learning - University of Moratuwa",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://open.uom.lk/verify",
    icon: Award,
    image: "/assets/achivements/PythonForBeginners.png"
  },
  {
    title: "AI/ML Engineer - Stage 2",
    issuer: "Centre for Open and Distance Education - SLIIT",
    year: "2026",
    type: "Certificate",
    credentialUrl: "https://code.sliit.org/certificates/7hd3rjbj4x",
    icon: Award,
    image: "/assets/achivements/AI-ML2.png"
  },
  {
    title: "AI/ML Engineer - Stage 1",
    issuer: "Centre for Open and Distance Education - SLIIT",
    year: "2025",
    type: "Certificate",
    credentialUrl: "https://code.sliit.org/certificates/6watlhu8tn",
    icon: Award,
    image: "/assets/achivements/AI-ML.png"
  },
  {
    title: "GitHub for Beginners",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    type: "Badge",
    icon: Trophy,
    image: "/assets/achivements/GitHub for beginners.png"
  },
  {
    title: "GitHub Actions - Beginner",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    type: "Badge",
    icon: Trophy,
    image: "/assets/achivements/GitHub_Action_Beginner.png"
  },
  {
    title: "GitHub Actions - Intermediate",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    type: "Badge",
    icon: Trophy,
    image: "/assets/achivements/GitHub_Action_Intermediate.png"
  },
  {
    title: "GitHub Actions - Advanced",
    issuer: "Nisal Gunawardhana",
    year: "2026",
    type: "Badge",
    icon: Trophy,
    image: "/assets/achivements/Github_Action_Advanced.png"
  },
]

export default function AchivementSection() {
  const linkedInProfileUrl = "https://www.linkedin.com/in/ravindu-piyumal-7b0a592a8/"
  const { ref, isInView } = useScrollAnimationFramer()
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showFullCertificate, setShowFullCertificate] = useState(false)
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [activeCategory, setActiveCategory] = useState<"Certificates" | "Badges">("Certificates")

  const certificates = achievements.filter((item) => item.type.toLowerCase() === "certificate")
  const badges = achievements.filter((item) => item.type.toLowerCase() === "badge")
  const filteredAchievements = activeCategory === "Certificates" ? certificates : badges

  const updateCurrentIndex = () => {
    const container = scrollContainerRef.current
    if (!container) return

    const cards = Array.from(container.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement
    )
    if (cards.length === 0) return

    const containerCenter = container.getBoundingClientRect().left + container.clientWidth / 2
    const closestIndex = cards.reduce((closest, card, index) => {
      const cardRect = card.getBoundingClientRect()
      const closestRect = cards[closest].getBoundingClientRect()
      const cardDistance = Math.abs(cardRect.left + cardRect.width / 2 - containerCenter)
      const closestDistance = Math.abs(closestRect.left + closestRect.width / 2 - containerCenter)
      return cardDistance < closestDistance ? index : closest
    }, 0)

    setCurrentIndex((index) => (index === closestIndex ? index : closestIndex))
  }

  const scrollToAchievement = (index: number) => {
    const card = scrollContainerRef.current?.children.item(index)
    if (card instanceof HTMLElement) {
      card.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.2,
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="relative overflow-hidden bg-transparent py-20"
    >
      <Animated3DBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={itemVariants}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center mb-6">
            <motion.div 
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0]
              }}
              transition={{ 
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="relative w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 via-amber-300 to-orange-400 shadow-xl flex items-center justify-center border-2 border-yellow-200 dark:border-yellow-500/60"
            >
              <Image
                src="/assets/images/achievement-medal.png"
                alt="Achievement medal"
                fill
                sizes="80px"
                className="object-contain p-3 drop-shadow-md"
              />
            </motion.div>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight">
            My Achivements, Certificates &amp; Badges
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Browse my verified credentials in a clean split view between certificates and badges.
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mb-10 flex flex-col items-center gap-3"
        >
          <div
            role="tablist"
            aria-label="Credential category"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-white/15 bg-white/[0.06] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_30px_rgba(0,0,0,0.22)] backdrop-blur-2xl"
          >
            <button
              onClick={() => {
                setActiveCategory("Certificates")
                setCurrentIndex(0)
                if (scrollContainerRef.current) scrollContainerRef.current.scrollTo({ left: 0, behavior: "auto" })
              }}
              role="tab"
              aria-selected={activeCategory === "Certificates"}
              className={`inline-flex min-w-[10rem] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/60 ${
                activeCategory === "Certificates"
                  ? "border-amber-200/65 bg-amber-300/40 text-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_20px_rgba(245,158,11,0.28)] hover:border-amber-100/80 hover:bg-amber-300/50"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-amber-200/35 hover:bg-amber-300/10 hover:text-amber-100"
              }`}
              aria-label="Show certificates"
            >
              <GraduationCap className="w-4 h-4" />
              <span>Certificates</span>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${
                activeCategory === "Certificates"
                  ? "border-amber-100/35 bg-amber-200/20 text-amber-50"
                  : "border-white/10 bg-white/[0.06] text-slate-300"
              }`}>
                {certificates.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveCategory("Badges")
                setCurrentIndex(0)
                if (scrollContainerRef.current) scrollContainerRef.current.scrollTo({ left: 0, behavior: "auto" })
              }}
              role="tab"
              aria-selected={activeCategory === "Badges"}
              className={`inline-flex min-w-[10rem] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold backdrop-blur-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/60 ${
                activeCategory === "Badges"
                  ? "border-amber-200/65 bg-amber-300/40 text-amber-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_20px_rgba(245,158,11,0.28)] hover:border-amber-100/80 hover:bg-amber-300/50"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-amber-200/35 hover:bg-amber-300/10 hover:text-amber-100"
              }`}
              aria-label="Show badges"
            >
              <Trophy className="w-4 h-4" />
              <span>Badges</span>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${
                activeCategory === "Badges"
                  ? "border-amber-100/35 bg-amber-200/20 text-amber-50"
                  : "border-white/10 bg-white/[0.06] text-slate-300"
              }`}>
                {badges.length}
              </span>
            </button>
          </div>

        </motion.div>

        <div className="relative">
          <motion.div
            ref={scrollContainerRef}
            onScroll={updateCurrentIndex}
            variants={containerVariants}
            className={`flex overflow-x-auto pb-8 gap-8 px-4 snap-x scrollbar-hide ${filteredAchievements.length === 1 ? "justify-center" : ""}`}
          >
            {filteredAchievements.length === 0 ? (
              <div className="w-full flex justify-center">
                <div className="w-full max-w-xl rounded-2xl border border-dashed border-slate-300/80 dark:border-slate-700/80 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md p-10 text-center">
                  <Trophy className="w-10 h-10 mx-auto mb-4 text-amber-500" />
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">No badges added yet</h3>
                  <p className="text-slate-600 dark:text-slate-400">Badge credentials will appear here once added.</p>
                </div>
              </div>
            ) : filteredAchievements.map((item, index) => {
              const Icon = item.icon
              const isBadge = item.type.toLowerCase() === "badge"
              return (
                <div key={index} className="inter-var snap-center flex-shrink-0">
                  {isBadge ? (
                    <button
                      onClick={() => setSelectedAchievement(item)}
                      className="group w-[18rem] text-left sm:w-[21rem]"
                    >
                      <div className="relative h-[16rem] w-full overflow-hidden">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-slate-400 dark:text-slate-600">
                            <Trophy className="w-12 h-12" />
                          </div>
                        )}
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <span className="text-white font-semibold tracking-wide uppercase text-sm">View Badge</span>
                        </div>
                      </div>
                      <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white text-center leading-snug px-2">
                        {item.title}
                      </h3>
                    </button>
                  ) : (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedAchievement(item)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault()
                          setSelectedAchievement(item)
                        }
                      }}
                      aria-label={`View credential details for ${item.title}`}
                      className="group/card relative flex h-[17rem] w-[20rem] cursor-pointer flex-col rounded-2xl border border-white/15 bg-white/[0.07] p-6 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_38px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-colors duration-300 hover:border-blue-300/45 hover:bg-blue-400/[0.1] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_38px_rgba(37,99,235,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/60 sm:w-[24rem]"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-amber-300 to-orange-400 shadow-md flex items-center justify-center border border-yellow-200/80 dark:border-yellow-500/70">
                            {Icon ? (
                              <Icon className="w-6 h-6 text-slate-900" />
                            ) : (
                              <span className="text-2xl">🏅</span>
                            )}
                          </div>
                        </div>
                        <div 
                          className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-700/50 shadow-sm"
                        >
                          {item.year}
                        </div>
                      </div>

                      <div
                        className="text-xl font-bold text-slate-900 dark:text-white mb-2 min-h-[3.5rem]"
                      >
                        {item.title}
                      </div>
                      
                      <p
                        className="text-slate-600 dark:text-slate-300 text-sm mb-4 min-h-[3.5rem]"
                      >
                        {item.issuer}
                      </p>

                      <div className="flex items-center justify-between mt-auto">
                        <div
                          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                        >
                          {item.type}
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 transition-colors group-hover/card:text-blue-200">
                          View credential
                          <ExternalLink className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  )}
              </div>
            )
            })}
          </motion.div>

          {activeCategory === "Certificates" && filteredAchievements.length > 1 && (
            <>
              <div className="pointer-events-none absolute bottom-10 left-0 top-0 w-10 bg-gradient-to-r from-[#071226]/35 to-transparent" />
              <div className="pointer-events-none absolute bottom-10 right-0 top-0 w-10 bg-gradient-to-l from-[#071226]/35 to-transparent" />
            </>
          )}
        
        {filteredAchievements.length > 1 && (
          <div className="flex justify-center items-center gap-6 mt-4">
            <button
              onClick={() => {
                if (scrollContainerRef.current && currentIndex > 0) {
                  const newIndex = currentIndex - 1
                  scrollToAchievement(newIndex)
                  setCurrentIndex(newIndex)
                }
              }}
              disabled={currentIndex === 0}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 ${
                currentIndex === 0
                  ? "cursor-not-allowed opacity-35"
                  : "hover:border-white/30 hover:bg-white/[0.14] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_0_18px_rgba(255,255,255,0.1)]"
              }`}
              aria-label="Previous"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl">
              <span className="text-lg font-bold text-slate-700 dark:text-slate-300">{currentIndex + 1}</span>
              <span className="text-slate-400 dark:text-slate-500">/</span>
              <span className="text-lg font-semibold text-slate-500 dark:text-slate-400">{filteredAchievements.length}</span>
            </div>
            <button
              onClick={() => {
                if (scrollContainerRef.current && currentIndex < filteredAchievements.length - 1) {
                  const newIndex = currentIndex + 1
                  scrollToAchievement(newIndex)
                  setCurrentIndex(newIndex)
                }
              }}
              disabled={currentIndex === filteredAchievements.length - 1}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 ${
                currentIndex === filteredAchievements.length - 1
                  ? "cursor-not-allowed opacity-35"
                  : "hover:border-white/30 hover:bg-white/[0.14] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_0_18px_rgba(255,255,255,0.1)]"
              }`}
              aria-label="Next"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedAchievement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setSelectedAchievement(null)
              setShowFullCertificate(false)
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
          >
            {showFullCertificate ? (
               <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative w-full h-full max-w-[95vw] max-h-[95vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
               >
                  <button
                    onClick={() => setShowFullCertificate(false)}
                    className="absolute top-4 right-4 z-50 p-3 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md border border-white/10 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                  
                  <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl">
                     {selectedAchievement.image && (
                        <Image
                           src={selectedAchievement.image}
                           alt={selectedAchievement.title}
                           fill
                           className="object-contain"
                           quality={100}
                        />
                     )}
                  </div>
                  <p className="mt-4 text-white font-medium bg-black/40 px-4 py-2 rounded-full backdrop-blur-md border border-white/10">
                     {selectedAchievement.title}
                  </p>
               </motion.div>
            ) : (
              <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-6xl w-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_0_40px_rgba(245,158,11,0.2)] border border-slate-200/60 dark:border-amber-400/50"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedAchievement(null)}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-white hover:bg-red-500 hover:text-white hover:rotate-90 transition-all duration-300 border border-slate-200 dark:border-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col md:flex-row h-full max-h-[85vh] md:h-[600px]">
                {/* View Mode Switcher - Overlaid on Image */}
                <div className="relative w-full md:w-[65%] h-[300px] md:h-full bg-slate-100 dark:bg-[#0B0F19] p-4 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/5 group/image">
                  {selectedAchievement.image ? (
                    <>
                      <div className="relative w-full h-full">
                        <Image
                          src={selectedAchievement.image}
                          alt={selectedAchievement.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <button
                        onClick={() => setShowFullCertificate(true)}
                        className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md border border-white/20 flex items-center gap-2 opacity-0 group-hover/image:opacity-100 transition-opacity transform translate-y-2 group-hover/image:translate-y-0"
                      >
                        <span>View Fullscreen</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </>
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                      <Award className="w-20 h-20 mb-3 opacity-50" />
                      <p className="text-sm font-medium">No previews available</p>
                    </div>
                  )}
                </div>

                {/* Details Section */}
                <div className="w-full md:w-[35%] p-6 md:p-8 flex flex-col bg-white dark:bg-[#0F172A] overflow-y-auto">
                  <div className="mb-auto">
                    {/* Year Pill */}
                    <div className="mb-6">
                       <span className="inline-block px-4 py-1.5 rounded-full text-sm font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border border-amber-200 dark:border-amber-700/50">
                          {selectedAchievement.year}
                       </span>
                    </div>

                    {/* Title & Issuer */}
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-tight">
                      {selectedAchievement.title}
                    </h3>
                    <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                      {selectedAchievement.issuer}
                    </p>
                    
                    {/* Certificate Type Box */}
                    <div className="mt-8 flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700/50">
                      <div className="p-3 bg-amber-100 dark:bg-amber-900/20 rounded-full text-amber-600 dark:text-amber-500 ring-1 ring-amber-500/20">
                        {selectedAchievement.icon ? <selectedAchievement.icon className="w-6 h-6" /> : <Award className="w-6 h-6" />}
                      </div>
                      <span className="text-lg font-semibold text-slate-700 dark:text-slate-200">
                        {selectedAchievement.type}
                      </span>
                    </div>
                  </div>

                  {selectedAchievement.type.toLowerCase() === "badge" ? (
                    <div className="mt-8">
                      <a
                        href={linkedInProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white font-bold shadow-lg shadow-blue-700/30 hover:shadow-xl hover:shadow-blue-700/40 hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <Linkedin className="w-4 h-4 relative z-10" />
                        <span className="relative z-10">View on LinkedIn</span>
                        <ExternalLink className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </a>
                      <p className="text-xs text-center text-slate-400 mt-3">
                        View this badge in my LinkedIn profile
                      </p>
                    </div>
                  ) : selectedAchievement.credentialUrl && selectedAchievement.credentialUrl !== "#" && (
                    <div className="mt-8">
                       <a 
                        href={selectedAchievement.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative flex items-center justify-center gap-2 w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-slate-900 to-slate-800 dark:from-white dark:to-slate-200 text-white dark:text-slate-900 font-bold shadow-lg shadow-slate-900/20 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-0.5 transition-all duration-300"
                      >
                        <span className="relative z-10">Verify Credential</span>
                        <ExternalLink className="w-4 h-4 relative z-10 group-hover:translate-x-0.5 transition-transform" />
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" /> {/* Hover gradient overlay for dark mode buttons often looks weird, keeping simple implies dark mode specific handling effectively done by bg colors above. For text-white button, simple hover lift is nice. */}
                      </a>
                      <p className="text-xs text-center text-slate-400 mt-3">
                        Verifies authenticity via external provider
                      </p>
                    </div>
                  )}
                </div>
              </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

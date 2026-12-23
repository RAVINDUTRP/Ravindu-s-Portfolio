"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import EducationSection from "@/components/education-section"
import SkillsSection from "@/components/skills-section"
import ProjectsSection from "@/components/projects-section"
import AchivementSection from "@/components/achivement"
import ContactSection from "@/components/contact-section"
import SocialSidebar from "@/components/social-sidebar"
import Footer from "@/components/footer"
import LoadingIndicator from "@/components/loading-indicator"
export default function Portfolio() {
  const [isLoadingVisible, setIsLoadingVisible] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoadingVisible(false), 320)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <div className="portfolio-background min-h-screen transition-colors duration-300">
        <Navbar />
        <SocialSidebar />

        <main className="scroll-snap-container">
          <motion.section
            id="home"
            className="section-blue scroll-snap-item"
            initial={{ opacity: 0, y: 18, scale: 0.99 }}
            animate={isLoadingVisible
              ? { opacity: 0, y: 18, scale: 0.99 }
              : { opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: isLoadingVisible ? 0 : 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <HeroSection />
          </motion.section>

          <section id="about" className="section-blue scroll-snap-item">
            <AboutSection />
          </section>

          <section id="education" className="section-blue scroll-snap-item">
            <EducationSection />
          </section>

          <section id="skills" className="section-purple scroll-snap-item">
            <SkillsSection />
          </section>

          <section id="projects" className="section-blue scroll-snap-item">
            <ProjectsSection />
          </section>

          <section id="achivements" className="section-purple scroll-snap-item">
            <AchivementSection />
          </section>

          <section id="contact" className="section-purple scroll-snap-item">
            <ContactSection />
          </section>
        </main>

        <Footer />
      </div>
      <div
        aria-hidden={!isLoadingVisible}
        className={`fixed inset-0 z-[200] flex items-center justify-center transform-gpu transition-[opacity,transform] duration-700 loading-exit-easing motion-reduce:transition-none ${
          isLoadingVisible
            ? "opacity-100 scale-100"
            : "pointer-events-none opacity-0 scale-[1.025]"
        }`}
      >
        <LoadingIndicator isExiting={!isLoadingVisible} />
      </div>
    </>
  )
}

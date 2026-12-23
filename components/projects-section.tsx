"use client"

import Image from "next/image"
import { Github, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useScrollAnimationFramer } from "@/hooks/use-scroll-animation"
import { useIsMobile } from "@/components/ui/use-mobile"
import { useState, useRef, useEffect } from "react";

export default function ProjectsSection() {
  const { ref, isInView } = useScrollAnimationFramer();
  const isMobile = useIsMobile();
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 1.5,
        staggerChildren: 0.25,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
      },
    },
  }

  type CoverflowStyle = {
    opacity: number;
    scale: number;
    rotateY: number;
    x: number;
    filter: string;
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.94, y: 40 },
    visible: (coverflow: CoverflowStyle) => ({
      ...coverflow,
      y: 0,
      transition: {
        duration: 0.42,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      },
    }),
  };

  const projects = [
    // Web Development
    {
      id: "web-1",
      title: "Coffee Shop",
      description: "A responsive, modern UI built with HTML, CSS & JavaScript. Clean layout, smooth interactions, and mobile-friendly design. Ideal as a stylish frontend or base for e-commerce.",
      image: "/assets/pro-images/coffee.jpg",
      technologies: ["Html", "CSS", "JavaScript"],
      githubLink: "https://github.com/RAVINDUTRP/Coffee-Shop.git",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Frontend Development",
    },
    {
      id: "web-2",
      title: "Diamond Crown",
      description: "A full-stack e-commerce solution with user authentication, product management, and secure payments.",
      image: "/assets/pro-images/diamond-crown.jpg",
      technologies: ["React.js", "MongoDB", "Node.js", "Tailwind CSS", "Express.js"],
      githubLink: "https://github.com/RAVINDUTRP/Diamond-Crown",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Full-Stack Development",
    },
    {
      id: "web-3",
      title: "Portfolio Website",
      description: "A modern, fully responsive personal portfolio website built to showcase projects, skills, and experience. Features smooth navigation, interactive UI components, and a clean design optimized for performance and accessibility.",
      image: "/assets/pro-images/portfolio1.png",
      technologies: ["TypeScript", "JavaScript", "CSS", "Tailwind CSS", "Next.js", "React"],
      githubLink: "https://github.com/RAVINDUTRP/Ravindu-s-Portfolio",
      liveLink: "https://beautiful-hamster-712e1d.netlify.app/",
      category: "Web Development",
      subCategory: "Frontend Development",
      featured: true,
    },
    {
      id: "web-4",
      title: "HealthCare+ - Smart Pharmacy Queue Reduction",
      description: "Smart pharmacy platform that lets patients upload prescriptions so pharmacies prepare orders ahead - significantly reducing wait times.",
      image: "/assets/pro-images/Healthcare+.png",
      technologies: ["React.js", ".NET (ASP.NET Core)", "Google Maps API", "Google OAuth"],
      githubLink: "https://github.com/RAVINDUTRP/HealthCare.git",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Full-Stack Development",
      featured: true,
    },
    {
      id: "web-5",
      title: "CampusHub - Smart Campus Operations Hub",
      description: "Full-stack university platform for facility bookings, maintenance tracking, and real-time notifications.",
      image: "/assets/pro-images/CampusHub.png",
      technologies: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker"],
      githubLink: "https://github.com/RAVINDUTRP/Smart-Campus-Hub.git",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Full-Stack Development",
    },
    {
      id: "web-6",
      title: "CanteenPro",
      description: "MERN-based canteen management system with online ordering, real-time tracking, role-based dashboards, analytics, and feedback handling.",
      image: "/assets/pro-images/CanteenPro.png",
      technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT Auth"],
      githubLink: "https://github.com/RAVINDUTRP/Canteen-Pro.git",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Full-Stack Development",
      featured: true,
    },
    {
      id: "web-7",
      title: "Invoice Generator",
      description: "A responsive invoice generator for a graphic design and printing studio, with customer details management, dynamic invoice items, automatic totals, a live A5 preview, and PDF export.",
      image: "/assets/pro-images/invoice-generator-banner.png",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      githubLink: "https://github.com/RAVINDUTRP/invoice-generator",
      liveLink: "https://sandaru-web-studio.netlify.app/",
      category: "Web Development",
      subCategory: "Frontend Development",
    },
    {
      id: "web-8",
      title: "Smart POS System",
      description: "A modern, responsive point-of-sale system for retail stores, featuring product catalog and inventory management, barcode scanning, checkout with automatic totals and discounts, multiple payment methods, and sales history.",
      image: "/assets/pro-images/smart-pos-banner.png",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vite"],
      githubLink: "https://github.com/RAVINDUTRP/smart-pos-system",
      liveLink: "#",
      category: "Web Development",
      subCategory: "Full-Stack Development",
    },
    // Mobile Application
    {
      id: "mobile-1",
      title: "Fitness Tracker (Demo)",
      description: "A mobile app to track workouts, nutrition, and progress with real-time sync.",
      image: "/placeholder.svg?height=400&width=600&text=Fitness+App",
      technologies: ["React Native", "Expo", "Firebase"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    {
      id: "mobile-2",
      title: "Task Manager (Demo)",
      description: "A cross-platform mobile app for managing daily tasks and reminders.",
      image: "/placeholder.svg?height=400&width=600&text=Task+Manager",
      technologies: ["Flutter", "Dart"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    {
      id: "mobile-3",
      title: "Recipe App (Demo)",
      description: "A mobile app for discovering and sharing recipes.",
      image: "/placeholder.svg?height=400&width=600&text=Recipe+App",
      technologies: ["Kotlin", "Firebase"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    {
      id: "mobile-4",
      title: "Event Planner (Demo)",
      description: "A mobile app to plan and manage events with friends.",
      image: "/placeholder.svg?height=400&width=600&text=Event+Planner",
      technologies: ["Swift", "iOS"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    {
      id: "mobile-5",
      title: "Expense Tracker (Demo)",
      description: "A mobile app to track expenses and manage budgets.",
      image: "/placeholder.svg?height=400&width=600&text=Expense+Tracker",
      technologies: ["React Native", "Redux"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    {
      id: "mobile-6",
      title: "Language Learning App (Demo)",
      description: "A gamified mobile app for learning new languages.",
      image: "/placeholder.svg?height=400&width=600&text=Language+Learning",
      technologies: ["Flutter", "Firebase"],
      githubLink: "#",
      liveLink: "#",
      category: "Mobile Application",
    },
    // UI/UX Design
    {
      id: "uiux-1",
      title: "Food Ordering App - FoodFusion",
      description: "A modern, clean UI/UX design for a food ordering mobile app.",
      image: "/assets/pro-images/food-app.webp",
      technologies: ["Figma"],
      githubLink: "https://www.figma.com/proto/2riSRu7qxF4Y9doUb9V1lO/MAD-Assignment1?node-id=0-1&t=sq4VA7rNsUir0Fja-1",
      liveLink: "#",
      category: "UI/UX Design",
    },
    {
      id: "uiux-2",
      title: "wasi.lk",
      description: "A UI/UX redesign concept for Wasi.lk, designed in Figma from low-fidelity wireframes to high-fidelity UI with a focus on clarity, usability, and product discovery.",
      image: "/assets/pro-images/wasilk.png",
      technologies: ["Figma"],
      githubLink: "https://www.figma.com/proto/sAgZBPNCu8zC87vYdsUBeS/Wasi.lk?page-id=0%3A1&node-id=3-6&p=f&viewport=273%2C191%2C0.05&t=nAtg7nZeyCeFF2W6-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=3%3A6",
      liveLink: "#",
      category: "UI/UX Design",
    },
  ];

  const categories = [
    "Web Development",
    "Mobile Application",
    "UI/UX Design",
    "Other",
  ];
  const webSubcategories = [
    "All",
    "Featured",
    "Frontend Development",
    "Backend Development",
    "Full-Stack Development",
    "DevOps / Deployment",
  ];

  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedWebSub, setSelectedWebSub] = useState<string>(webSubcategories[0]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const container = scrollRef.current;
      const firstCard = container?.firstElementChild;
      if (!container || !(firstCard instanceof HTMLElement)) {
        setCurrentIndex(0);
        return;
      }

      const sidePadding = Math.max(0, (container.clientWidth - firstCard.offsetWidth) / 2);
      container.style.paddingLeft = `${sidePadding}px`;
      container.style.paddingRight = `${sidePadding}px`;
      container.scrollTo({ left: 0, behavior: "auto" });
      setCurrentIndex(0);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [selectedCategory, selectedWebSub]);

  const filteredProjects = [...projects]
    .filter(p => p.category === selectedCategory)
    .filter(p => selectedCategory !== 'Web Development' || selectedWebSub === 'All' || (selectedWebSub === 'Featured' ? (p as any).featured : (p as any).subCategory === selectedWebSub))
    .filter(p => selectedCategory !== 'Mobile Application' || !/demo/i.test(p.title + p.description))
    .reverse();

  const scrollToProject = (index: number) => {
    const container = scrollRef.current;
    const card = container?.children.item(index);
    if (!container || !(card instanceof HTMLElement)) return;

    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const left = container.scrollLeft + cardRect.left + cardRect.width / 2
      - (containerRect.left + container.clientWidth / 2);
    container.scrollTo({ left, behavior: "smooth" });
  };

  const updateCurrentIndex = (container: HTMLDivElement) => {
    const cards = Array.from(container.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement
    );
    if (cards.length === 0) return;

    const containerCenter = container.getBoundingClientRect().left + container.clientWidth / 2;
    const closestIndex = cards.reduce((closest, card, index) => {
      const cardRect = card.getBoundingClientRect();
      const closestRect = cards[closest].getBoundingClientRect();
      const cardDistance = Math.abs(cardRect.left + cardRect.width / 2 - containerCenter);
      const closestDistance = Math.abs(closestRect.left + closestRect.width / 2 - containerCenter);
      return cardDistance < closestDistance ? index : closest;
    }, 0);

    setCurrentIndex((index) => (index === closestIndex ? index : closestIndex));
  };

  return (
    <motion.div 
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      className="bg-transparent py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">My Projects</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-6">
            A collection of my recent work, showcasing my skills and passion for development.
          </p>
          <div className="mb-2 w-full overflow-x-auto overscroll-x-contain hide-scrollbar lg:overflow-visible">
            <div role="group" aria-label="Filter projects by category" className="mx-auto flex w-max min-w-full snap-x snap-mandatory justify-start gap-3 px-1 pb-2 lg:w-fit lg:min-w-0 lg:flex-wrap lg:justify-center lg:px-0 lg:pb-0 lg:snap-none">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`shrink-0 snap-start whitespace-nowrap rounded-full border-2 px-4 py-2 text-sm font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200/70
                    ${selectedCategory === category
                      ? 'border-blue-400 bg-blue-700/90 text-white shadow-md shadow-blue-900/20 dark:border-blue-300/70 dark:bg-blue-500/90'
                      : 'bg-white/10 dark:bg-gray-800/45 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-700 hover:bg-blue-50/20 dark:hover:bg-blue-900/30'}
                  `}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          {selectedCategory === 'Web Development' && (
            <div className="flex justify-center gap-2 mt-4">
              <div className="flex flex-wrap gap-2 justify-center w-full">
                {webSubcategories.map((sub) => (
                  <button
                    key={sub}
                    onClick={() => setSelectedWebSub(sub)}
                    aria-pressed={selectedWebSub === sub}
                    className={`inline-flex items-center justify-center whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-200/60
                      ${selectedWebSub === sub
                        ? 'border-blue-300/45 bg-blue-400/20 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_6px_18px_rgba(37,99,235,0.14)]'
                        : 'border-white/10 bg-white/[0.04] text-gray-300 hover:border-white/25 hover:bg-white/[0.11] hover:text-white'}
                    `}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <div className="mb-16">
          <motion.div
            ref={scrollRef}
            role="region"
            aria-label="Project cards"
            aria-roledescription="carousel"
            variants={containerVariants}
            className="flex snap-x snap-mandatory gap-4 sm:gap-6 overflow-x-auto overscroll-x-contain hide-scrollbar p-3 sm:p-6 mt-8"
            style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
            onScroll={(e) => {
              updateCurrentIndex(e.currentTarget);
            }}
          >
            {filteredProjects.map((project, index) => {
              // Determine font size based on description length
              let descFontSize = "text-base";
              if (project.description.length < 80) descFontSize = "text-lg";
              else if (project.description.length > 180) descFontSize = "text-sm";
              const distance = Math.abs(index - currentIndex);
              const direction = Math.sign(index - currentIndex);
              const coverflowStyle: CoverflowStyle = {
                opacity: isMobile
                  ? Math.max(0.82, 1 - distance * 0.1)
                  : Math.max(0.45, 1 - distance * 0.24),
                scale: isMobile
                  ? Math.max(0.9, 1 - distance * 0.05)
                  : Math.max(0.76, 1 - distance * 0.12),
                rotateY: isMobile ? 0 : -direction * Math.min(distance * 12, 28),
                x: isMobile ? 0 : -direction * Math.min(distance * 16, 32),
                filter: isMobile ? "blur(0px)" : `blur(${Math.min(distance, 2) * 0.8}px)`,
              };

              return (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  custom={coverflowStyle}
                  role="group"
                  tabIndex={0}
                  aria-roledescription="slide"
                  aria-label={`Project ${index + 1} of ${filteredProjects.length}: ${project.title}`}
                  onClick={() => scrollToProject(index)}
                  onKeyDown={(event) => {
                    if (event.target !== event.currentTarget) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      scrollToProject(index);
                    }
                  }}
                  whileHover={{ 
                    scale: index === currentIndex ? 1.03 : coverflowStyle.scale,
                    y: -6, // slightly less lift
                    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.22), 0 18px 44px rgba(0,0,0,0.28), 0 0 18px rgba(59,130,246,0.12)",
                    zIndex: 30,
                    transition: { 
                      type: "spring",
                      stiffness: 300,
                      damping: 30,
                      mass: 0.8
                    }
                  }}
                  whileTap={{ 
                    scale: 0.985,
                    transition: { 
                      type: "spring",
                      stiffness: 400,
                      damping: 25
                    }
                  }}
                  className="group relative w-[min(88vw,360px)] min-w-[260px] snap-center overflow-hidden rounded-3xl border border-white/15 bg-white/[0.07] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_16px_38px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition-all duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300/70 sm:w-[320px] sm:min-w-[320px] sm:max-w-[320px]"
                  style={{ minHeight: 340, zIndex: 20 - distance, transformStyle: "preserve-3d" }}
                >
                  {/* Image Section */}
                  <div
                    className={`relative w-full overflow-hidden ${
                      project.id === "web-7"
                        ? "aspect-video bg-slate-950/60"
                        : "h-40 sm:h-52"
                    }`}
                  >
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className={`h-full w-full ${
                        project.id === "web-7"
                          ? "object-contain"
                          : "object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
                  </div>
                  {/* Card Content */}
                  <div className="relative z-20 p-7 flex flex-col h-[calc(100%-13rem)]">
                    <h3 className="text-lg sm:text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight drop-shadow-sm">{project.title}</h3>
                    <p className={`text-gray-600 dark:text-gray-300 mb-4 flex-1 text-sm sm:${descFontSize}`}>{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 text-xs font-semibold px-3 py-1 rounded-full shadow-sm border border-blue-200 dark:border-blue-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-3 mt-auto items-center justify-center">
                      {project.category === "UI/UX Design" ? (
                        <div className="flex items-center h-full justify-end w-full">
                          <FigmaButton figmaLink={project.githubLink} />
                        </div>
                      ) : (
                        <>
                          {(project.liveLink && project.liveLink !== '#' && project.liveLink !== '##') ? (
                            <Button
                              variant="outline"
                              size="sm"
                              className={`flex-1 border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400 bg-blue-500/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] backdrop-blur-xl transition-all duration-200 ${
                                project.title === "Portfolio Website"
                                  ? "hover:bg-blue-500/15 dark:hover:bg-blue-900/30 hover:border-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:shadow-[0_0_10px_rgba(59,130,246,0.3),0_0_20px_rgba(59,130,246,0.18)]"
                                  : "hover:bg-blue-500/15 dark:hover:bg-blue-900/30"
                              }`}
                              asChild
                            >
                              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()}>
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Live Demo
                              </a>
                            </Button>
                          ) : (
                            <Button
                              variant="outline"
                              size="sm"
                              className="flex-1 border-blue-500 bg-blue-500/[0.06] text-blue-600 opacity-60 backdrop-blur-xl dark:border-blue-400 dark:text-blue-400"
                              disabled
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Live Demo
                            </Button>
                          )}
                          {project.githubLink && project.githubLink !== '#' && (
                            <div className="flex items-center h-full">
                              <GithubButton githubLink={project.githubLink} />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {filteredProjects.length > 1 && (
          <div className="flex justify-center items-center gap-6 mt-4">
            <button
              onClick={() => {
                if (scrollRef.current && currentIndex > 0) {
                  const newIndex = currentIndex - 1
                  scrollToProject(newIndex)
                  setCurrentIndex(newIndex)
                }
              }}
              disabled={currentIndex === 0}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 ${
                currentIndex === 0
                  ? "cursor-not-allowed opacity-35"
                  : "hover:border-white/30 hover:bg-white/[0.14] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_0_18px_rgba(255,255,255,0.1)]"
              }`}
              aria-label="Previous project"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl">
              <span className="text-lg font-bold text-slate-700 dark:text-slate-300">{currentIndex + 1}</span>
              <span className="text-slate-400 dark:text-slate-500">/</span>
              <span className="text-lg font-semibold text-slate-500 dark:text-slate-400">{filteredProjects.length}</span>
            </div>
            <button
              onClick={() => {
                if (scrollRef.current && currentIndex < filteredProjects.length - 1) {
                  const newIndex = currentIndex + 1
                  scrollToProject(newIndex)
                  setCurrentIndex(newIndex)
                }
              }}
              disabled={currentIndex === filteredProjects.length - 1}
              className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_8px_20px_rgba(0,0,0,0.2)] backdrop-blur-xl transition-all duration-300 ${
                currentIndex === filteredProjects.length - 1
                  ? "cursor-not-allowed opacity-35"
                  : "hover:border-white/30 hover:bg-white/[0.14] hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_0_18px_rgba(255,255,255,0.1)]"
              }`}
              aria-label="Next project"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
       <style jsx global>{`
         .hide-scrollbar::-webkit-scrollbar {
           display: none;
         }
         .hide-scrollbar {
           -ms-overflow-style: none;
           scrollbar-width: none;
         }
         .scrollbar-hide {
           -ms-overflow-style: none;
           scrollbar-width: none;
         }
         .scrollbar-hide::-webkit-scrollbar {
           display: none;
         }
       `}</style>
      </div>
    </motion.div>
  )
}

function GithubButton({ githubLink }: { githubLink: string }) {
  const [isActive, setIsActive] = useState(false);
  const isDark = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  return (
    <a
      href={githubLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View on GitHub"
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200 border-none shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 p-0 group
        bg-white focus:ring-[#797979] ${isActive ? '' : 'hover:bg-gray-100'}
        `}
      style={{ WebkitTapHighlightColor: 'transparent' }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onMouseLeave={() => setIsActive(false)}
      onClick={e => { e.stopPropagation(); setIsActive(false); (e.currentTarget as HTMLAnchorElement).blur(); }}
    >
      <span className={`inline-flex w-full h-full rounded-full overflow-hidden items-center justify-center transition-all duration-200
        ${isActive ? 'scale-95 shadow-none' : 'group-hover:scale-110 group-hover:shadow-[0_0_0_4px_rgba(36,41,47,0.15)]'}
      `}>
        <Image src="/assets/pro-images/github-light.svg" alt="GitHub" width={32} height={32} className="w-full h-full object-contain" />
      </span>
    </a>
  );
}

function FigmaButton({ figmaLink }: { figmaLink: string }) {
  const [isActive, setIsActive] = useState(false);
  return (
    <a
      href={figmaLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View on Figma"
      className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200 border-none shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 p-0 group
        bg-white dark:bg-black focus:ring-[#797979] ${isActive ? '' : 'hover:bg-gray-100'}
        `}
      style={{ WebkitTapHighlightColor: 'transparent' }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onMouseLeave={() => setIsActive(false)}
      onClick={e => { e.stopPropagation(); setIsActive(false); (e.currentTarget as HTMLAnchorElement).blur(); }}
    >
      <span className={`inline-flex w-full h-full rounded-full overflow-hidden items-center justify-center transition-all duration-200
        ${isActive ? 'scale-95 shadow-none' : 'group-hover:scale-110 group-hover:shadow-[0_0_0_4px_rgba(36,41,47,0.15)]'}
      `}>
        <Image src="/assets/pro-images/figma.gif" alt="Figma" width={24} height={24} className="w-6 h-6 dark:w-5 dark:h-5 object-contain" />
      </span>
    </a>
  );
}

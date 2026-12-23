"use client"

import { useEffect, useState } from "react"
import { Eye, Mouse } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { useIsMobile } from "@/components/ui/use-mobile"
import dynamic from 'next/dynamic';

const PDFDownloadButton = dynamic(() => import('@/components/PDFDownloadButton'), { ssr: false });

const roleTitles = [
  "Full Stack Developer",
  "Frontend Developer",
  "UI/UX Designer",
  "Tech Enthusiast",
];

export default function Hero() {
  const isMobile = useIsMobile();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roleTitles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-transparent text-white">
      <div className="pointer-events-none absolute inset-0 z-0 lg:hidden">
        <img
          src="/HeaderImageCutout.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[35%_top] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/20 via-[#020617]/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
      </div>
      {/* Scroll cue */}
      <motion.a
         href="#about"
         aria-label="Scroll to About Me"
         animate={{ y: [0, 5, 0] }}
         transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
         onClick={(e) => {
           e.preventDefault();
           const element = document.getElementById('about');
           if (element) {
             element.scrollIntoView({ behavior: 'smooth' });
           }
         }}
         className="absolute left-1/2 bottom-8 hidden -translate-x-1/2 items-center justify-center z-20 lg:flex">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_8px_24px_rgba(0,0,0,0.22)] backdrop-blur-xl">
          <Mouse className="h-4 w-4 text-white/75" aria-hidden="true" />
        </span>
        <span className="sr-only">Scroll to About Me</span>
      </motion.a>
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 pt-24 pb-28 sm:px-8 lg:pl-24 lg:pr-8 lg:py-0">
        <div className="grid min-h-[calc(100svh-13rem)] items-end gap-0 lg:min-h-screen lg:items-end lg:pb-24 lg:grid-cols-[48%_52%]">
          <div className="relative z-20 text-left">
            <div className="mb-4 inline-block rounded-2xl border border-white/15 bg-white/[0.08] px-4 py-2 text-sm font-semibold text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_30px_rgba(0,0,0,0.25)] backdrop-blur-xl">
              Hello, I&apos;m
            </div>
            <p
              className="mb-2 block text-4xl font-black uppercase tracking-tight text-white sm:text-5xl xl:text-6xl"
              style={{ textShadow: "0 1px 0 rgba(255,255,255,0.32), 0 0 18px rgba(255,255,255,0.12)" }}
            >
              RAVINDU PIYUMAL
            </p>

            <h1
              className="mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-xl font-black leading-tight text-transparent drop-shadow-[0_0_14px_rgba(56,189,248,0.2)] sm:text-2xl lg:mb-5 lg:text-3xl xl:text-4xl"
            >
              {roleTitles[roleIndex]}
            </h1>

            <p className="max-w-xl text-xs leading-5 text-slate-200 sm:text-sm sm:leading-6 lg:text-base" style={{ textShadow: '0 2px 12px rgba(0,0,0,0.10)' }}>
              Passionate about creating beautiful, functional, and user-centered digital experiences. I bring ideas to life through{' '}
              <span className="font-bold text-blue-500">code</span>{' '}and{' '}
              <span className="font-bold text-fuchsia-500">design</span>.
            </p>

            <div className={`mt-7 flex ${isMobile ? 'flex-col' : 'flex-row'} gap-3 sm:gap-4 justify-start`}>
              <Button
                size={isMobile ? 'sm' : 'default'}
                className={`flex items-center justify-center gap-2 rounded-full border border-white/25 bg-gradient-to-r from-blue-600/80 to-indigo-500/80 font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_28px_rgba(37,99,235,0.24)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500/90 hover:to-indigo-400/90 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_14px_32px_rgba(37,99,235,0.34)] ${isMobile ? 'w-full px-4 py-2.5 text-sm' : 'w-[220px] px-6 py-4 text-sm'}`}
                onClick={() => {
                  const element = document.getElementById('projects');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <Eye className="h-5 w-5" />
                View Projects
              </Button>
              <PDFDownloadButton />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, y: [0, -12, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.8, ease: "easeOut" },
              scale: { duration: 0.8, ease: "easeOut" },
              y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            }}
            className="relative mx-auto hidden h-[420px] w-full items-end justify-center sm:h-[540px] lg:absolute lg:right-[-24vw] lg:top-0 lg:z-0 lg:flex lg:h-[135vh] lg:w-screen lg:justify-end"
          >
            <img
              src="/HeaderImageCutout.png"
              alt="Ravindu Piyumal"
              className="relative z-10 h-full w-full object-contain object-right-bottom"
              style={{
                opacity: 0.9,
                transform: "perspective(1200px) rotateY(-4deg) translateZ(48px) scaleX(1.08)",
                transformOrigin: "right center",
                filter: "drop-shadow(0 26px 26px rgba(2,6,23,0.62)) drop-shadow(0 0 32px rgba(96,165,250,0.05))",
                WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 86%, rgba(0,0,0,0.65) 93%, transparent 99%)",
                maskImage: "linear-gradient(to bottom, #000 0%, #000 86%, rgba(0,0,0,0.65) 93%, transparent 99%)",
              }}
            />
          </motion.div>
        </div>
      </div>

    </section>
  )
}

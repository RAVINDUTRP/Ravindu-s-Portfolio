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
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 z-0 lg:hidden">
        <img
          src="/HeaderImageCutout.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-[35%_top] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-black/25 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-transparent" />
        <div className="absolute left-4 top-[36%] z-10 translate-x-2 rounded-2xl border border-gray-400/25 bg-zinc-900/80 px-3 py-2 text-sm font-semibold text-white/50 shadow-[0_12px_30px_rgba(0,0,0,0.4)] backdrop-blur-sm lg:hidden">
          Hello, I&apos;m
          <span className="absolute right-[-5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-gray-400/25 bg-zinc-900/80" />
        </div>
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
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-800/80 shadow-lg backdrop-blur-sm">
          <Mouse className="h-4 w-4 text-gray-400" aria-hidden="true" />
        </span>
        <span className="sr-only">Scroll to About Me</span>
      </motion.a>
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 pt-24 pb-28 sm:px-8 lg:pl-24 lg:pr-8 lg:py-0">
        <div
          className="pointer-events-none absolute left-[33%] top-[8%] z-30 hidden flex-col gap-2 text-center text-[clamp(2.5rem,4vw,4rem)] font-black uppercase leading-[0.86] tracking-[0.02em] opacity-30 lg:flex"
          style={{
            fontWeight: 900,
            color: "rgba(255, 255, 255, 0.05)",
            transform: "translateX(-50%) perspective(1000px) translateZ(0px) rotateY(0deg)",
            transformOrigin: "center center",
          }}
        >
          <span>RAVINDU PIYUMAL</span>
        </div>
        <div className="grid min-h-[calc(100svh-13rem)] items-end gap-0 lg:min-h-screen lg:items-end lg:pb-24 lg:grid-cols-[48%_52%]">
          <div className="relative z-20 text-left">
            <p className="mb-2 block text-4xl font-black uppercase tracking-tight text-white sm:text-5xl xl:text-6xl">
              RAVINDU PIYUMAL
            </p>

            <h1
              className="mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-xl font-black leading-tight text-transparent sm:text-2xl lg:mb-5 lg:text-3xl xl:text-4xl"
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
                className={`flex items-center gap-2 rounded-full border-0 bg-gradient-to-r from-blue-600 to-indigo-500 font-semibold text-white transition-none ${isMobile ? 'w-full px-4 py-2.5 text-sm' : 'px-6 py-4 text-sm shadow-xl shadow-blue-950/20'}`}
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
            className="relative mx-auto hidden h-[420px] w-full items-end justify-center sm:h-[540px] lg:absolute lg:right-[-24vw] lg:top-0 lg:flex lg:h-[135vh] lg:w-screen lg:justify-end"
          >
            <div className="absolute right-[clamp(16rem,24vw,30rem)] min-[1600px]:right-[clamp(28rem,27vw,33rem)] top-[23%] z-20 hidden -translate-x-10 rounded-2xl border border-gray-400/25 bg-zinc-900/80 px-4 py-2.5 text-sm font-semibold text-white/50 shadow-[0_12px_30px_rgba(0,0,0,0.35)] backdrop-blur-sm lg:block">
              Hello, I&apos;m
              <span className="absolute -bottom-1.5 left-5 h-3 w-3 rotate-45 border-b border-r border-gray-400/25 bg-zinc-900/80" />
            </div>
            <img
              src="/HeaderImageCutout.png"
              alt="Ravindu Piyumal"
              className="relative z-10 h-full w-full object-contain object-right-bottom"
              style={{
                opacity: 0.9,
                transform: "perspective(1200px) rotateY(-4deg) translateZ(48px) scaleX(1.08)",
                transformOrigin: "right center",
                filter: "drop-shadow(0 28px 26px rgba(0,0,0,0.85)) drop-shadow(0 0 38px rgba(96,165,250,0.12))",
              }}
            />
          </motion.div>
        </div>
      </div>

    </section>
  )
}

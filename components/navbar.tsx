"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { navigateToSection } from "@/lib/section-navigation"

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Achievements", href: "#achivements" },
  ]

  const scrollToSection = (href: string) => {
    navigateToSection(href)
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {/* Beautiful Gradient + Blur Overlay Above Navbar */}
      <div
        className={`fixed top-0 left-0 w-full h-16 z-40 pointer-events-none ${isScrolled ? 'opacity-100' : 'opacity-0'} dark:hidden`}
        style={{
          background: 'linear-gradient(to bottom, rgba(3,7,18,0.9) 60%, rgba(3,7,18,0.0) 100%)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />
      <div
        className={`fixed top-0 left-0 w-full h-16 z-40 pointer-events-none ${isScrolled ? 'opacity-100' : 'opacity-0'} hidden dark:block`}
        style={{
          background: 'linear-gradient(to bottom, rgba(3,7,18,0.9) 60%, rgba(3,7,18,0.0) 100%)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
        }}
      />
      <nav className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6">
        <div className="relative mx-auto max-w-6xl">
          {/* Rounded Navigation Container */}
          <div
            className={`relative overflow-hidden rounded-full border border-white/15 bg-[#071226]/65 px-6 py-1.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_38px_rgba(0,0,0,0.32)] backdrop-blur-2xl lg:pr-3 ${isScrolled ? "shadow-xl" : "shadow-md"} before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:bg-gradient-to-b before:from-white/[0.08] before:via-transparent before:to-blue-300/[0.04]`}
          >
            <div className="relative z-10 flex items-center justify-between">
              {/* Logo - Left */}
              <div className="text-lg font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                MyPortfolio ✨
              </div>

              {/* Desktop Navigation - Center */}
              <div className="hidden items-center space-x-3 lg:flex">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="relative rounded-full border border-transparent px-2.5 py-1.5 text-sm font-medium text-white/90 transition-all duration-300 hover:border-white/35 hover:bg-white/15 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_22px_rgba(255,255,255,0.18)] focus-visible:border-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {/* Right Side */}
              <div className="flex items-center space-x-4">
                {/* Contact Me - Desktop Button */}
                <div className="hidden lg:block">
                  <button
                    onClick={() => scrollToSection("#contact")}
                    className="rounded-full border border-blue-300/30 bg-gradient-to-b from-blue-500/90 to-blue-700/90 px-5 py-2 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_0_18px_rgba(59,130,246,0.3)] transition-all hover:border-blue-200/60 hover:from-blue-400 hover:to-blue-600 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_0_24px_rgba(59,130,246,0.65)]"
                  >
                    Contact Me
                  </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center lg:hidden">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(true)}
                    className="h-8 w-8 rounded-full text-white hover:bg-white/10"
                  >
                    <Menu className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Modern Slide-Out Half Sidebar Menu */}
      {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <div
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] md:hidden"
            />

            {/* Right-Side Slide-Out Half Sidebar */}
            <div
              className="fixed right-0 top-0 bottom-0 z-[101] flex h-full w-[75vw] max-w-[300px] flex-col border-l border-white/15 bg-[#071226]/85 p-6 shadow-2xl backdrop-blur-2xl md:hidden"
            >
              {/* Sidebar Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800/80">
                <span className="font-bold text-base bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  MyPortfolio ✨
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="rounded-full text-slate-200 hover:bg-white/10"
                  >
                    <X className="h-6 w-6 text-gray-200" />
                  </Button>
                </div>
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col gap-3 mt-8">
                {navItems.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => scrollToSection(item.href)}
                    className="w-full text-left px-4 py-3 text-base font-semibold text-slate-200 hover:text-blue-400 hover:bg-white/5 rounded-xl flex items-center justify-between group"
                  >
                    <span>{item.name}</span>
                    <span className="opacity-0 group-hover:opacity-100 text-blue-400 font-bold">
                      →
                    </span>
                  </button>
                ))}
                <button
                    onClick={() => scrollToSection("#contact")}
                    className="w-full text-center px-4 py-3 mt-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 to-indigo-500 rounded-xl"
                  >
                    Contact Me
                  </button>
              </div>
            </div>
          </>
      )}
    </>
  )
}

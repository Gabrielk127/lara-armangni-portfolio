"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

const navItems = [
  { label: "Início", href: "#hero" },
  { label: "Portfólio", href: "#about" },
  { label: "Projetos", href: "#projects" },
  { label: "Expertise", href: "#services" },
  { label: "FAQ", href: "#faq" },
  { label: "Contato", href: "#contact" },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("#hero")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { threshold: 0.3 },
    )

    const sectionIds = navItems.map((item) => item.href.replace("#", ""))
    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileMenuOpen])

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false)
  }, [])

  const scrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border/30"
            : "bg-transparent",
        )}
      >
        <nav className="container mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Logo / Name */}
          <Link
            href="/"
            className="group flex flex-col"
            onClick={scrollToTop}
          >
            <span className="text-lg md:text-xl font-medium tracking-tight text-foreground transition-colors duration-300">
              Lara Armangni
            </span>
            <span className="text-[10px] tracking-[0.35em] uppercase text-muted-foreground/70 -mt-0.5">
              Architect
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative px-4 py-2 text-xs tracking-[0.15em] uppercase transition-colors duration-300",
                    activeSection === item.href
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                  {activeSection === item.href && (
                    <motion.span
                      layoutId="activeSection"
                      className="absolute bottom-0 left-4 right-4 h-px bg-primary"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <Link
            href="#contact"
            className={cn(
              "hidden lg:inline-flex items-center gap-2 px-6 py-2.5 text-xs tracking-[0.15em] uppercase transition-all duration-500 border",
              scrolled
                ? "border-primary/40 text-foreground hover:bg-primary hover:text-primary-foreground"
                : "border-foreground/20 text-foreground hover:border-foreground/60",
            )}
          >
            Fale comigo
          </Link>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden z-[60] relative w-8 h-8 flex flex-col items-center justify-center"
            aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span
              className={cn(
                "block w-6 h-px bg-foreground transition-all duration-500 absolute",
                mobileMenuOpen ? "rotate-45 top-[15px]" : "top-[10px]",
              )}
            />
            <span
              className={cn(
                "block w-4 h-px bg-foreground transition-all duration-500 absolute right-2",
                mobileMenuOpen ? "opacity-0 translate-x-2" : "opacity-100 top-[16px]",
              )}
            />
            <span
              className={cn(
                "block w-6 h-px bg-foreground transition-all duration-500 absolute",
                mobileMenuOpen ? "-rotate-45 top-[15px]" : "top-[22px]",
              )}
            />
          </button>
        </nav>
      </header>

      {/* Mobile menu fullscreen overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[55] bg-background flex flex-col justify-center px-8"
          >
            {/* Decorative line */}
            <div className="absolute top-0 left-8 right-8 h-px bg-border/20 mt-20" />

            <nav className="flex flex-col gap-2">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: [0.25, 0.46, 0.45, 0.94] as const,
                  }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "block py-3 text-4xl md:text-5xl font-light tracking-tight transition-all duration-300",
                      activeSection === item.href
                        ? "text-foreground"
                        : "text-muted-foreground/50 hover:text-foreground hover:translate-x-3",
                    )}
                    onClick={closeMobileMenu}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs tracking-[0.2em] text-muted-foreground/40 font-normal">
                        0{index + 1}
                      </span>
                      {item.label}
                    </span>
                  </Link>
                  <div className="h-px bg-border/10" />
                </motion.div>
              ))}
            </nav>

            {/* Mobile CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="mt-12"
            >
              <Link
                href="#contact"
                className="inline-flex items-center gap-3 px-8 py-4 border border-foreground/20 text-sm tracking-[0.2em] uppercase text-foreground hover:bg-foreground hover:text-background transition-all duration-500"
                onClick={closeMobileMenu}
              >
                Fale comigo
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            </motion.div>

            {/* Bottom info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-8 left-8 right-8 flex justify-between items-end text-xs text-muted-foreground/40 tracking-wide"
            >
              <span>© 2025 Lara Armangni</span>
              <span className="tracking-[0.2em] uppercase">Architecture</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

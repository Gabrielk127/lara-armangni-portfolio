"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { HighlightedText } from "./highlighted-text"

const galleryImages = [
  {
    src: "/images/project-1.jpg",
    alt: "Projeto de arquitetura residencial",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/project-1.jpg",
    alt: "Detalhe de design exterior",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/project-2.jpg",
    alt: "Design de espaço interior",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/project-4.jpg",
    alt: "Arquitetura de espaço de trabalho",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/project-3.jpg",
    alt: "Detalhe arquitetônico",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/project-4.jpg",
    alt: "Arquitetura moderna",
    span: "col-span-2 row-span-1",
  }, {
    src: "/images/project-1.jpg",
    alt: "Exterior design detail",
    span: "col-span-1 row-span-1",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  },
}

export function GalleryPresentation() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(galleryRef, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-32 md:py-29 bg-background text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left column - Sticky title */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">
              Conheça meu
            </p>
            <h2 className="text-6xl md:text-6xl font-medium leading-[1.15] tracking-tight mb-6 text-balance lg:text-8xl">
              <HighlightedText>Portfólio</HighlightedText>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
              Arquitetura é mais do que estrutura — é como experimentamos o
              mundo. Criamos espaços que nutrem o espírito humano.
            </p>
          </div>

          {/* Right column - Gallery grid */}
          <div className="relative">
            {/* Edge shadow overlay */}
            <div
              className="absolute inset-0 z-10 pointer-events-none"
              style={{
                boxShadow:
                  "inset 0 0 40px 20px var(--background), inset 0 0 80px 40px rgba(26, 21, 18, 0.4)",
              }}
            />
            <motion.div
              ref={galleryRef}
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid grid-cols-3 auto-rows-[minmax(90px,1fr)] gap-2"
            >
              {galleryImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  variants={itemVariants}
                  className={`relative group overflow-hidden rounded-lg ${image.span}`}
                  style={{
                    boxShadow:
                      "0 8px 32px rgba(26, 21, 18, 0.6), 0 2px 8px rgba(26, 21, 18, 0.4)",
                  }}
                >
                  {/* Image */}
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />

                  {/* Inset shadow for depth */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      boxShadow:
                        "inset 0 -40px 60px -20px rgba(26, 21, 18, 0.5), inset 0 2px 20px rgba(26, 21, 18, 0.15)",
                    }}
                  />

                  {/* Subtle index number on hover */}
                  <div className="absolute bottom-3 left-4 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                    <span className="text-xs tracking-[0.2em] text-foreground/70 font-medium">
                      0{index + 1}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

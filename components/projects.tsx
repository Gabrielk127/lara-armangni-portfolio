"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Villa Serena",
    category: "Residencial",
    location: "Malibu, Califórnia",
    year: "2024",
    image: "/images/project-1.jpg",
    span: "col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "The Glass Pavilion",
    category: "Comercial",
    location: "Tóquio, Japão",
    year: "2023",
    image: "/images/project-2.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    title: "Casa Terra",
    category: "Residencial",
    location: "Lisboa, Portugal",
    year: "2023",
    image: "/images/project-3.jpg",
    span: "col-span-1 row-span-2",
  },
  {
    id: 4,
    title: "Nordic Retreat",
    category: "Hotelaria",
    location: "Oslo, Noruega",
    year: "2024",
    image: "/images/project-4.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 5,
    title: "Residência Aurora",
    category: "Residencial",
    location: "São Paulo, Brasil",
    year: "2024",
    image: "/images/project-1.jpg",
    span: "col-span-1 row-span-1",
  },
  {
    id: 6,
    title: "Edifício Horizonte",
    category: "Comercial",
    location: "Rio de Janeiro, Brasil",
    year: "2023",
    image: "/images/project-2.jpg",
    span: "col-span-2 row-span-1",
  },
  {
    id: 7,
    title: "Casa Brisa",
    category: "Residencial",
    location: "Florianópolis, Brasil",
    year: "2024",
    image: "/images/project-3.jpg",
    span: "col-span-1 row-span-1",
  },

]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export function Projects() {
  const galleryRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(galleryRef, { once: true, margin: "-80px" })

  return (
    <section id="projects" className="py-32 md:py-29 bg-secondary/50 text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">Trabalhos Selecionados</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight">Projetos em Destaque</h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group"
          >
            Ver todos os projetos
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="relative">
          {/* Edge shadow overlay */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{
              boxShadow:
                "inset 0 0 50px 25px var(--secondary), inset 0 0 100px 50px rgba(44, 38, 33, 0.3)",
            }}
          />

          <motion.div
            ref={galleryRef}
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 md:grid-cols-3 auto-rows-[minmax(140px,1fr)] md:auto-rows-[minmax(180px,1fr)] gap-2 md:gap-3"
          >
            {projects.map((project) => (
              <motion.article
                key={project.id}
                variants={itemVariants}
                className={`relative group cursor-pointer overflow-hidden rounded-lg ${project.span}`}
                style={{
                  boxShadow:
                    "0 8px 32px rgba(26, 21, 18, 0.6), 0 2px 8px rgba(26, 21, 18, 0.4)",
                }}
              >
                {/* Image */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                />

                {/* Permanent bottom gradient for depth */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    boxShadow:
                      "inset 0 -60px 80px -20px rgba(26, 21, 18, 0.6), inset 0 2px 20px rgba(26, 21, 18, 0.15)",
                  }}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(26,21,18,0.95)] via-[rgba(26,21,18,0.4)] to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out" />

                {/* Project info - appears on hover */}
                <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-6">
                  {/* Category pill */}
                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75 ease-out">
                    <span className="inline-block text-[10px] md:text-xs tracking-[0.2em] uppercase text-primary/80 mb-2">
                      {project.category}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 ease-out">
                    <h3 className="text-lg md:text-2xl font-medium text-foreground mb-1 leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Location & Year */}
                  <div className="transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-150 ease-out">
                    <div className="flex items-center justify-between">
                      <p className="text-xs md:text-sm text-muted-foreground/80">
                        {project.location}
                      </p>
                      <span className="text-xs text-muted-foreground/50">
                        {project.year}
                      </span>
                    </div>
                  </div>

                  {/* Arrow icon */}
                  <div className="absolute top-4 right-4 md:top-6 md:right-6 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-200 ease-out">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border border-foreground/20 flex items-center justify-center backdrop-blur-sm bg-background/10">
                      <ArrowUpRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-foreground" />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

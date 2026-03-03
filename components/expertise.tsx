"use client"

import { useEffect, useRef, useState } from "react"
import { Home, Building, Armchair, Trees } from "lucide-react"
import { HighlightedText } from "./highlighted-text"

const expertiseAreas = [
  {
    title: "Design Residencial",
    description: "Criando lares que equilibram beleza com habitabilidade, onde cada espaço serve tanto à forma quanto à função.",
    icon: Home,
  },
  {
    title: "Arquitetura Comercial",
    description:
      "Projetando espaços de trabalho que inspiram produtividade e refletem os valores de organizações inovadoras.",
    icon: Building,
  },
  {
    title: "Arquitetura de Interiores",
    description:
      "Curando interiores que harmonizam com suas estruturas arquitetônicas, criando experiências espaciais coesas.",
    icon: Armchair,
  },
  {
    title: "Planejamento Urbano",
    description:
      "Moldando comunidades através da integração cuidadosa de espaços públicos, estruturas e elementos naturais.",
    icon: Trees,
  },
]

export function Expertise() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"))
          if (entry.isIntersecting) {
            setVisibleItems((prev) => [...new Set([...prev, index])])
          }
        })
      },
      { threshold: 0.2 },
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-32 md:py-29 bg-background text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-20">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">O que fazemos</p>
          <h2 className="text-6xl font-medium leading-[1.15] tracking-tight mb-6 text-balance lg:text-8xl">
            <HighlightedText>Expertise</HighlightedText> refinada
            <br />
            pela prática
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Cada projeto se baseia em décadas de experiência coletiva, resultando em uma arquitetura que é tanto inovadora
            quanto atemporal.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
          {expertiseAreas.map((area, index) => {
            const Icon = area.icon
            return (
              <div
                key={area.title}
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                data-index={index}
                className={`relative pl-8 border-l border-border transition-all duration-700 ${visibleItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`transition-all duration-1000 ${visibleItems.includes(index) ? "animate-draw-stroke" : ""
                    }`}
                  style={{
                    transitionDelay: `${index * 150}ms`,
                  }}
                >
                  <Icon className="w-10 h-10 mb-4 text-foreground" strokeWidth={1.25} />
                </div>
                <h3 className="text-xl font-medium mb-4">{area.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{area.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

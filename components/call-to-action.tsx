"use client"

import { ArrowRight } from "lucide-react"
import { HighlightedText } from "./highlighted-text"

export function CallToAction() {
  return (
    <section id="contact" className="py-32 md:py-29 bg-secondary/80 text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground/80 text-sm tracking-[0.3em] uppercase mb-8">Iniciar um Projeto</p>

          <h2 className="text-3xl md:text-4xl lg:text-6xl font-medium leading-[1.1] tracking-tight mb-8 text-balance">
            Pronta para criar
            <br />
            algo <HighlightedText>extraordinário</HighlightedText>?
          </h2>

          <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Vamos conversar sobre como podemos dar vida à sua visão. Todo grande espaço começa com uma conversa.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:hello@hously.com"
              className="inline-flex items-center justify-center gap-3 bg-foreground text-secondary px-8 py-4 text-sm tracking-wide hover:bg-foreground/90 transition-colors duration-300 group"
            >
              Iniciar conversa
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+1234567890"
              className="inline-flex items-center justify-center gap-2 border border-foreground/30 px-8 py-4 text-sm tracking-wide hover:bg-foreground/10 transition-colors duration-300"
            >
              Agendar uma ligação
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

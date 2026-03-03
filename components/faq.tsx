"use client"

import { useState } from "react"
import { Plus } from "lucide-react"

const faqs = [
  {
    question: "Onde ficam seus projetos?",
    answer:
      "Nosso estúdio é baseado em São Paulo, mas trabalhamos em projetos em todo o Brasil e em localidades selecionadas internacionalmente. Acreditamos em criar arquitetura que responda ao seu contexto e comunidade específicos.",
  },
  {
    question: "Qual é o prazo do processo de projeto?",
    answer:
      "Os prazos dos projetos variam conforme o escopo e a complexidade. Um projeto residencial típico leva de 6 a 12 meses, desde o conceito inicial até a documentação para construção. Trabalhamos em estreita colaboração com os clientes para estabelecer cronogramas realistas.",
  },
  {
    question: "Como vocês abordam o design sustentável?",
    answer:
      "A sustentabilidade é parte integral da nossa prática, não um complemento. Priorizamos estratégias de design passivo, seleção de materiais, eficiência energética e durabilidade. Cada projeto é projetado para minimizar o impacto ambiental, maximizando o conforto e a conexão com a natureza.",
  },
  {
    question: "Quais serviços vocês oferecem?",
    answer:
      "Oferecemos serviços completos de arquitetura, incluindo planejamento geral, projeto esquemático, desenvolvimento de projeto, documentação para construção e acompanhamento de obra. Podemos adaptar nossos serviços para atender às necessidades específicas do seu projeto.",
  },
  {
    question: "Vocês trabalham com estruturas existentes?",
    answer:
      "Com certeza. Gostamos do desafio de projetos de reuso adaptativo e reforma. Seja uma preservação histórica ou uma adição moderna, abordamos estruturas existentes com respeito, trazendo-as para um diálogo com a vida contemporânea.",
  },
  {
    question: "Como começamos?",
    answer:
      "Comece com uma consulta inicial onde discutimos sua visão, terreno, orçamento e cronograma. Isso nos ajuda a entender se somos a escolha certa para o seu projeto. A partir daí, elaboramos um escopo de trabalho e proposta de honorários personalizados.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="py-20 md:py-29 bg-background text-foreground">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mb-16">
          <p className="text-muted-foreground text-sm tracking-[0.3em] uppercase mb-6">FAQ</p>
          <h2 className="text-6xl font-medium leading-[1.15] tracking-tight mb-6 text-balance lg:text-7xl">
            Perguntas & Respostas
          </h2>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full py-6 flex items-start justify-between gap-6 text-left group"
              >
                <span className="text-lg font-medium text-foreground transition-colors group-hover:text-foreground/70">
                  {faq.question}
                </span>
                <Plus
                  className={`w-6 h-6 text-foreground flex-shrink-0 transition-transform duration-300 ${openIndex === index ? "rotate-45" : "rotate-0"
                    }`}
                  strokeWidth={1.5}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
              >
                <p className="text-muted-foreground leading-relaxed pb-6 pr-12">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

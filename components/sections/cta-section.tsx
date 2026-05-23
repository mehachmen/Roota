"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { RootALogo } from "@/components/roota-logo"
import { ResearchPopup } from "@/components/research-popup"

const SURVEY_URL = "https://forms.yandex.ru/u/6a0efc4f5056909d9c6bc722/"

export function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [isPopupOpen, setIsPopupOpen] = useState(false)

  return (
    <section ref={ref} className="relative py-24 lg:py-32 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <RootALogo size={64} className="mx-auto mb-8" />
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">
            Готов строить проекты{" "}
            <span className="text-primary text-glow-green">от корня?</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            Помоги нам создать таск-менеджер, построенный под то, 
            как на самом деле работает мышление.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green transition-all duration-300 px-10"
              onClick={() => setIsPopupOpen(true)}
            >
              Подробнее
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border hover:bg-secondary/50 transition-all duration-300 px-10"
            >
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Пройти опрос
                <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 flex items-center justify-center gap-4 text-muted-foreground/40"
        >
          <div className="w-2 h-2 rounded-full bg-primary/30" />
          <div className="w-20 h-px bg-border" />
          <div className="w-3 h-3 rounded-full bg-primary/50" />
          <div className="w-20 h-px bg-border" />
          <div className="w-2 h-2 rounded-full bg-primary/30" />
        </motion.div>
      </div>

      {/* Research Popup */}
      <ResearchPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />
    </section>
  )
}

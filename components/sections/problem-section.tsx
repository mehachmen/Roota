"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function ProblemSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 lg:py-32 px-4 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-muted-foreground mb-4 block">
            Проблема
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Линейные списки не показывают{" "}
            <span className="text-muted-foreground">реальную структуру</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Traditional list view */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glassmorphism rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <span className="text-sm text-muted-foreground">Обычный To-Do</span>
              </div>
              
              <div className="space-y-3">
                {[
                  { text: "Изучить конкурентов", checked: true },
                  { text: "Набросать wireframes", checked: true },
                  { text: "Собрать макеты", checked: false },
                  { text: "Сделать прототип", checked: false },
                  { text: "Протестировать на юзерах", checked: false },
                  { text: "Учесть фидбек", checked: false },
                  { text: "Финальный дизайн", checked: false },
                  { text: "Разработка", checked: false },
                  { text: "Запуск", checked: false },
                ].map((item, i) => (
                  <div
                    key={i}
                    className={`flex items-center gap-3 py-2 px-3 rounded-lg ${
                      item.checked ? "bg-muted/30" : "bg-muted/10"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded border ${
                        item.checked
                          ? "bg-muted-foreground/30 border-muted-foreground/30"
                          : "border-muted-foreground/30"
                      }`}
                    >
                      {item.checked && (
                        <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={item.checked ? "text-muted-foreground line-through" : "text-foreground/80"}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-xl bg-red-500/5 border border-red-500/20">
                <p className="text-sm text-muted-foreground">
                  <span className="text-red-400">Проблема:</span> Зависимости не видны. 
                  Что можно делать параллельно? Что блокирует остальное?
                </p>
              </div>
            </div>
          </motion.div>

          {/* Graph view */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            <div className="glassmorphism rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">Граф-вид RootA</span>
              </div>

              <div className="relative h-[340px]">
                <svg className="w-full h-full" viewBox="0 0 300 280">
                  {/* Connections */}
                  <motion.path
                    d="M150 30 L80 80 M150 30 L220 80"
                    stroke="rgba(100, 160, 120, 0.4)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                  <motion.path
                    d="M80 80 L60 140 M80 80 L100 140 M220 80 L200 140 M220 80 L240 140"
                    stroke="rgba(100, 160, 120, 0.3)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.7 }}
                  />
                  <motion.path
                    d="M60 140 L90 200 M100 140 L90 200 M200 140 L210 200 M240 140 L210 200"
                    stroke="rgba(100, 160, 120, 0.2)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.8, delay: 0.9 }}
                  />
                  <motion.path
                    d="M90 200 L150 250 M210 200 L150 250"
                    stroke="rgba(100, 160, 120, 0.15)"
                    strokeWidth="2"
                    fill="none"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 0.8, delay: 1.1 }}
                  />

                  {/* Nodes */}
                  <motion.circle cx="150" cy="30" r="14" fill="#78b490" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.5 }} style={{ filter: "drop-shadow(0 0 8px rgba(120, 180, 144, 0.5))" }} />
                  <motion.circle cx="80" cy="80" r="12" fill="#78b490" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.6 }} style={{ filter: "drop-shadow(0 0 8px rgba(120, 180, 144, 0.5))" }} />
                  <motion.circle cx="220" cy="80" r="12" fill="#d4a853" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.7 }} style={{ filter: "drop-shadow(0 0 10px rgba(212, 168, 83, 0.6))" }} />
                  <motion.circle cx="60" cy="140" r="10" fill="#78b490" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.8 }} />
                  <motion.circle cx="100" cy="140" r="10" fill="#5a6a5f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.85 }} />
                  <motion.circle cx="200" cy="140" r="10" fill="#5a6a5f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.9 }} />
                  <motion.circle cx="240" cy="140" r="10" fill="#5a6a5f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 0.95 }} />
                  <motion.circle cx="90" cy="200" r="9" fill="#3a4a3f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1 }} />
                  <motion.circle cx="210" cy="200" r="9" fill="#3a4a3f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1.05 }} />
                  <motion.circle cx="150" cy="250" r="12" fill="#3a4a3f" initial={{ scale: 0 }} animate={isInView ? { scale: 1 } : {}} transition={{ delay: 1.1 }} />

                  {/* Labels */}
                  <text x="150" y="55" textAnchor="middle" className="fill-muted-foreground text-[10px]">Проект</text>
                  <text x="80" y="105" textAnchor="middle" className="fill-muted-foreground text-[10px]">Ресёрч</text>
                  <text x="220" y="105" textAnchor="middle" className="fill-muted-foreground text-[10px]">Дизайн</text>
                  <text x="150" y="275" textAnchor="middle" className="fill-muted-foreground text-[10px]">Запуск</text>
                </svg>
              </div>

              <div className="mt-4 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  <span className="text-primary">Решение:</span> Зависимости видны сразу. 
                  Параллельные ветки очевидны. Понятно, что откроется следующим.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

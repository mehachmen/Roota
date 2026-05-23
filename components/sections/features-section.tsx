"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

export function FeaturesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [animationStep, setAnimationStep] = useState(0)

  // Animate through steps when in view
  useEffect(() => {
    if (isInView) {
      const timer1 = setTimeout(() => setAnimationStep(1), 1500)
      const timer2 = setTimeout(() => setAnimationStep(2), 3000)
      const timer3 = setTimeout(() => setAnimationStep(3), 4500)
      return () => {
        clearTimeout(timer1)
        clearTimeout(timer2)
        clearTimeout(timer3)
      }
    }
  }, [isInView])

  return (
    <section ref={ref} className="relative py-24 lg:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-primary mb-4 block">
            Возможности
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            {"Всё, что нужно для работы с "}
            <span className="text-muted-foreground">идеями и проектами</span>
            <br />в одном инструменте
          </h2>
        </motion.div>

        {/* Connected Feature Cards - First 3 */}
        <div className="relative grid lg:grid-cols-3 gap-6 mb-6">
          {/* Connection lines between cards */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block" style={{ zIndex: 1 }}>
            {/* Line from card 1 to card 2 */}
            <motion.line
              x1="33.33%"
              y1="50%"
              x2="50%"
              y2="50%"
              stroke="rgba(100, 160, 120, 0.4)"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={animationStep >= 1 ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            />
            {/* Energy pulse from card 2 to card 3 */}
            <motion.line
              x1="66.66%"
              y1="50%"
              x2="83%"
              y2="50%"
              stroke="rgba(100, 160, 120, 0.4)"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={animationStep >= 2 ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            />
          </svg>

          {/* Card 1: Graph View */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0 }}
            className="glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-colors duration-300 relative z-10"
          >
            <div className="relative h-32 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 120 80">
                <motion.circle 
                  cx="60" cy="15" r="6" 
                  className="fill-primary"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.3 }}
                  style={{ filter: "drop-shadow(0 0 6px rgba(120, 180, 144, 0.6))" }}
                />
                <motion.circle 
                  cx="30" cy="40" r="5" 
                  className="fill-primary/70"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 }}
                />
                <motion.circle 
                  cx="60" cy="45" r="5" 
                  className="fill-accent"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.5 }}
                  style={{ filter: "drop-shadow(0 0 8px rgba(212, 168, 83, 0.6))" }}
                />
                <motion.circle 
                  cx="90" cy="40" r="5" 
                  className="fill-primary/70"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: 0.4 }}
                />
                <circle cx="20" cy="65" r="4" className="fill-primary/50" />
                <circle cx="50" cy="70" r="4" className="fill-primary/50" />
                <circle cx="70" cy="70" r="4" className="fill-primary/50" />
                <circle cx="100" cy="65" r="4" className="fill-primary/50" />
                <line x1="60" y1="21" x2="30" y2="35" className="stroke-node-line" strokeWidth="1.5" />
                <line x1="60" y1="21" x2="60" y2="40" className="stroke-node-line" strokeWidth="1.5" />
                <line x1="60" y1="21" x2="90" y2="35" className="stroke-node-line" strokeWidth="1.5" />
                <line x1="30" y1="45" x2="20" y2="61" className="stroke-node-line/50" strokeWidth="1" />
                <line x1="60" y1="50" x2="50" y2="66" className="stroke-node-line/50" strokeWidth="1" />
                <line x1="60" y1="50" x2="70" y2="66" className="stroke-node-line/50" strokeWidth="1" />
                <line x1="90" y1="45" x2="100" y2="61" className="stroke-node-line/50" strokeWidth="1" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Граф-представление</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Строй проект как живую карту. Узлы, ветки и связи помогают видеть всю картину целиком и не терять важное.
            </p>
          </motion.div>

          {/* Card 2: Dependencies */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-colors duration-300 relative z-10"
          >
            <div className="relative h-32 flex items-center justify-center">
              <div className="flex items-center gap-2">
                <motion.div 
                  className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center"
                  animate={animationStep >= 1 ? { 
                    boxShadow: ["0 0 0 0 rgba(120, 180, 144, 0)", "0 0 15px 5px rgba(120, 180, 144, 0.4)", "0 0 0 0 rgba(120, 180, 144, 0)"]
                  } : {}}
                  transition={{ duration: 1.5, repeat: animationStep >= 1 ? Infinity : 0, repeatDelay: 2 }}
                >
                  <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <svg className="w-8 h-4 text-primary/40" fill="none" viewBox="0 0 32 16">
                  <path d="M0 8h24M24 8l-6-6M24 8l-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <motion.div 
                  className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center"
                  animate={animationStep >= 1 ? {
                    boxShadow: ["0 0 0 0 rgba(212, 168, 83, 0)", "0 0 20px 8px rgba(212, 168, 83, 0.5)", "0 0 10px 4px rgba(212, 168, 83, 0.3)"]
                  } : {}}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <div className="w-3 h-3 rounded-full bg-accent" />
                </motion.div>
                <motion.svg 
                  className="w-8 h-4"
                  fill="none" 
                  viewBox="0 0 32 16"
                  initial={{ opacity: 0.3 }}
                  animate={animationStep >= 2 ? { opacity: 1 } : { opacity: 0.3 }}
                  transition={{ duration: 0.5 }}
                >
                  <path 
                    d="M0 8h24M24 8l-6-6M24 8l-6 6" 
                    stroke={animationStep >= 2 ? "rgba(100, 160, 120, 0.6)" : "rgba(120, 120, 120, 0.3)"}
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeDasharray={animationStep >= 2 ? "0" : "4 4"}
                  />
                </motion.svg>
                <motion.div 
                  className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${
                    animationStep >= 2 ? "bg-primary/20" : "bg-muted/30"
                  }`}
                  animate={animationStep >= 2 ? {
                    boxShadow: ["0 0 0 0 rgba(120, 180, 144, 0)", "0 0 20px 8px rgba(120, 180, 144, 0.5)", "0 0 10px 4px rgba(120, 180, 144, 0.3)"]
                  } : {}}
                  transition={{ duration: 0.8 }}
                >
                  <motion.svg 
                    className={`w-5 h-5 transition-colors duration-500 ${
                      animationStep >= 2 ? "text-primary" : "text-muted-foreground/50"
                    }`}
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    {animationStep >= 2 ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    )}
                  </motion.svg>
                </motion.div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Зависимости задач</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {"Укажи, что за чем должно идти. Выполни нужные шаги — и новые узлы откроются автоматически. Никакого хаоса и догадок."}
            </p>
          </motion.div>

          {/* Card 3: Visual Progress - Connected to card 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.16 }}
            className={`glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-all duration-500 relative z-10 ${
              animationStep >= 2 ? "border-primary/20" : ""
            }`}
          >
            <div className="relative h-32 flex items-center justify-center">
              {/* Multi-branch progress visualization */}
              <svg className="w-full h-full" viewBox="0 0 140 80">
                {/* Main branch */}
                <motion.line
                  x1="20" y1="40" x2="50" y2="40"
                  stroke="rgba(100, 160, 120, 0.4)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 2 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.4 }}
                />
                
                {/* Top branch */}
                <motion.path
                  d="M50 40 Q65 40 75 25 L95 25"
                  stroke="rgba(100, 160, 120, 0.3)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 2 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
                
                {/* Middle branch */}
                <motion.line
                  x1="50" y1="40" x2="95" y2="40"
                  stroke="rgba(100, 160, 120, 0.4)"
                  strokeWidth="2"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 2 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                />
                
                {/* Bottom branch */}
                <motion.path
                  d="M50 40 Q65 40 75 55 L95 55"
                  stroke="rgba(100, 160, 120, 0.3)"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 2 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                />

                {/* Start node (completed) */}
                <motion.circle
                  cx="20" cy="40" r="6"
                  className="fill-primary"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 2 ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.3 }}
                  style={{ filter: animationStep >= 2 ? "drop-shadow(0 0 8px rgba(120, 180, 144, 0.6))" : "none" }}
                />
                
                {/* Junction node */}
                <motion.circle
                  cx="50" cy="40" r="5"
                  className="fill-accent"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 2 ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  style={{ filter: animationStep >= 2 ? "drop-shadow(0 0 8px rgba(212, 168, 83, 0.6))" : "none" }}
                />

                {/* End nodes - top */}
                <motion.circle
                  cx="95" cy="25" r="5"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 3 ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                  className={animationStep >= 3 ? "fill-primary" : "fill-muted-foreground/30"}
                  style={{ filter: animationStep >= 3 ? "drop-shadow(0 0 6px rgba(120, 180, 144, 0.5))" : "none" }}
                />
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={animationStep >= 3 ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                >
                  <path 
                    d="M92 25 L94 27 L99 22" 
                    stroke="white" 
                    strokeWidth="1.5" 
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.g>

                {/* End nodes - middle */}
                <motion.circle
                  cx="95" cy="40" r="5"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 2 ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.4 }}
                  className={animationStep >= 2 ? "fill-accent" : "fill-muted-foreground/30"}
                  style={{ filter: animationStep >= 2 ? "drop-shadow(0 0 8px rgba(212, 168, 83, 0.5))" : "none" }}
                />

                {/* End nodes - bottom with lock */}
                <motion.circle
                  cx="95" cy="55" r="5"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 2 ? { scale: 1 } : { scale: 0.5 }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                  className="fill-muted-foreground/30"
                />
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={animationStep >= 2 ? { opacity: 0.5 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 }}
                >
                  <rect x="92" y="53" width="6" height="5" rx="1" fill="currentColor" className="text-muted-foreground/50" />
                  <path d="M93 53 v-1 a2 2 0 0 1 4 0 v1" stroke="currentColor" strokeWidth="1" fill="none" className="text-muted-foreground/50" />
                </motion.g>

                {/* Final destination */}
                <motion.line
                  x1="95" y1="25" x2="120" y2="40"
                  stroke="rgba(100, 160, 120, 0.2)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 3 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.4, delay: 0.5 }}
                />
                <motion.line
                  x1="95" y1="40" x2="120" y2="40"
                  stroke="rgba(100, 160, 120, 0.2)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                  initial={{ pathLength: 0 }}
                  animate={animationStep >= 3 ? { pathLength: 1 } : { pathLength: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                />
                <motion.circle
                  cx="120" cy="40" r="6"
                  className="fill-muted-foreground/20"
                  initial={{ scale: 0 }}
                  animate={animationStep >= 3 ? { scale: 1 } : { scale: 0 }}
                  transition={{ duration: 0.3, delay: 0.7 }}
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Визуальный прогресс</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Смотри, как продвигается проект в реальном времени. Цвета и состояния узлов показывают, что уже сделано, а что ждёт тебя дальше.
            </p>
          </motion.div>
        </div>

        {/* Bottom row - remaining 3 cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 4: Branching */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-colors duration-300"
          >
            <div className="relative h-32 flex items-center justify-center">
              <svg className="w-full h-full" viewBox="0 0 120 80">
                <path d="M20 40 Q40 40 50 25 Q60 10 80 10 L100 10" className="stroke-primary/60" strokeWidth="2" fill="none" />
                <path d="M20 40 L100 40" className="stroke-primary" strokeWidth="2" fill="none" />
                <path d="M20 40 Q40 40 50 55 Q60 70 80 70 L100 70" className="stroke-primary/60" strokeWidth="2" fill="none" />
                <circle cx="20" cy="40" r="5" className="fill-primary" />
                <circle cx="100" cy="10" r="4" className="fill-primary/60" />
                <circle cx="100" cy="40" r="5" className="fill-accent" />
                <circle cx="100" cy="70" r="4" className="fill-primary/60" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Ветвление путей</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Работай над несколькими направлениями параллельно. Ветки сходятся, когда приходит время объединить результаты.
            </p>
          </motion.div>

          {/* Card 5: Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-colors duration-300"
          >
            <div className="relative h-32 flex items-center justify-center">
              <div className="w-16 h-28 rounded-xl border-2 border-primary/30 bg-background/50 relative overflow-hidden">
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full bg-muted" />
                <div className="absolute inset-2 top-4 rounded-lg bg-primary/5 flex items-center justify-center">
                  <motion.div 
                    className="w-3 h-3 rounded-full bg-primary"
                    animate={{ 
                      boxShadow: ["0 0 0 0 rgba(120, 180, 144, 0)", "0 0 12px 4px rgba(120, 180, 144, 0.4)", "0 0 0 0 rgba(120, 180, 144, 0)"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                </div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Сначала мобильный</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Создан для работы одной рукой. Жесты, масштабирование и навигация заточены под сенсорное управление.
            </p>
          </motion.div>

          {/* Card 6: Animations */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glassmorphism rounded-2xl p-6 group hover:border-primary/30 transition-colors duration-300"
          >
            <div className="relative h-32 flex items-center justify-center">
              <motion.div
                className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
                animate={{ scale: [1, 1.1, 1], boxShadow: ["0 0 0 0 rgba(120, 180, 144, 0)", "0 0 20px 10px rgba(120, 180, 144, 0.3)", "0 0 0 0 rgba(120, 180, 144, 0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-primary"
                  animate={{ scale: [1, 0.9, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
            </div>
            <h3 className="text-lg font-semibold mb-2 mt-4">Живые анимации</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Узлы пульсируют, связи светятся, прогресс течёт по графу. Каждое действие отзывается визуальным откликом.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"

export function MobileAppMockup() {
  const nodes = [
    { id: 1, x: 50, y: 15, label: "Проект", status: "complete" },
    { id: 2, x: 30, y: 35, label: "Ресёрч", status: "complete" },
    { id: 3, x: 70, y: 35, label: "Дизайн", status: "active" },
    { id: 4, x: 20, y: 55, label: "Доки", status: "complete" },
    { id: 5, x: 45, y: 55, label: "Прототип", status: "pending" },
    { id: 6, x: 75, y: 55, label: "Тесты", status: "pending" },
    { id: 7, x: 30, y: 75, label: "Ревью", status: "locked" },
    { id: 8, x: 60, y: 75, label: "Деплой", status: "locked" },
  ]

  const connections = [
    { from: 1, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 4 },
    { from: 2, to: 5 },
    { from: 3, to: 5 },
    { from: 3, to: 6 },
    { from: 4, to: 7 },
    { from: 5, to: 7 },
    { from: 5, to: 8 },
    { from: 6, to: 8 },
  ]

  const getNodeColor = (status: string) => {
    switch (status) {
      case "complete":
        return "#78b490"
      case "active":
        return "#d4a853"
      case "pending":
        return "#5a6a5f"
      case "locked":
        return "#3a4a3f"
      default:
        return "#4a5a4f"
    }
  }

  const getNodeGlow = (status: string) => {
    switch (status) {
      case "complete":
        return "0 0 12px rgba(120, 180, 144, 0.5)"
      case "active":
        return "0 0 16px rgba(212, 168, 83, 0.6)"
      default:
        return "none"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="relative mx-auto"
    >
      {/* Phone frame */}
      <div className="relative w-[280px] h-[560px] rounded-[40px] bg-gradient-to-b from-[#2a2a2e] to-[#1a1a1e] p-2 shadow-2xl">
        {/* Screen bezel */}
        <div className="relative w-full h-full rounded-[32px] bg-[#0d0d10] overflow-hidden">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 py-3">
            <span className="text-xs text-muted-foreground">9:41</span>
            <div className="flex items-center gap-1">
              <div className="w-4 h-2 rounded-sm border border-muted-foreground/50">
                <div className="w-3/4 h-full bg-primary rounded-sm" />
              </div>
            </div>
          </div>

          {/* App header */}
          <div className="px-4 py-2">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-foreground">Мой проект</h3>
              <div className="flex gap-2">
                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                  <svg className="w-3 h-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center">
                  <svg className="w-3 h-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-1">4 из 8 задач выполнено</p>
          </div>

          {/* Graph view */}
          <div className="relative h-[380px] mx-2 rounded-2xl bg-[#0a0a0d] overflow-hidden">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              {/* Connection lines */}
              {connections.map((conn, i) => {
                const fromNode = nodes.find((n) => n.id === conn.from)!
                const toNode = nodes.find((n) => n.id === conn.to)!
                return (
                  <motion.line
                    key={i}
                    x1={fromNode.x}
                    y1={fromNode.y}
                    x2={toNode.x}
                    y2={toNode.y}
                    stroke="rgba(100, 160, 120, 0.3)"
                    strokeWidth="0.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                  />
                )
              })}

              {/* Nodes */}
              {nodes.map((node, i) => (
                <motion.g key={node.id}>
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="5"
                    fill={getNodeColor(node.status)}
                    style={{ filter: `drop-shadow(${getNodeGlow(node.status)})` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 + i * 0.08 }}
                  />
                  {node.status === "active" && (
                    <motion.circle
                      cx={node.x}
                      cy={node.y}
                      r="7"
                      fill="none"
                      stroke="rgba(212, 168, 83, 0.4)"
                      strokeWidth="0.5"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </motion.g>
              ))}
            </svg>

            {/* Node labels overlay */}
            <div className="absolute inset-0">
              {nodes.map((node) => (
                <motion.div
                  key={node.id}
                  className="absolute text-[8px] text-muted-foreground whitespace-nowrap"
                  style={{
                    left: `${node.x}%`,
                    top: `${node.y + 5}%`,
                    transform: "translateX(-50%)",
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  {node.label}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Bottom nav */}
          <div className="absolute bottom-4 left-4 right-4 flex justify-around py-2 rounded-full glassmorphism">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <div className="w-8 h-8 rounded-full flex items-center justify-center">
              <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative glow */}
      <div className="absolute -inset-8 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
    </motion.div>
  )
}

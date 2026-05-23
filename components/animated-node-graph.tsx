"use client"

import { useEffect, useRef } from "react"

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  pulse: number
  pulseSpeed: number
}

interface Connection {
  from: number
  to: number
  opacity: number
  targetOpacity: number
}

export function AnimatedNodeGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const particlesRef = useRef<Particle[]>([])
  const connectionsRef = useRef<Map<string, Connection>>(new Map())

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // More particles for denser network
    const particleCount = Math.min(70, Math.floor(window.innerWidth / 25))
    const particles: Particle[] = []

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        // Slow drift like fireflies
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        radius: Math.random() * 1.5 + 1,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.006 + Math.random() * 0.012,
      })
    }

    particlesRef.current = particles
    // Increased connection distance by ~40%
    const connectionDistance = 210

    const getConnectionKey = (i: number, j: number) => {
      return i < j ? `${i}-${j}` : `${j}-${i}`
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const currentConnections = new Set<string>()

      // Update particles
      particlesRef.current.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        // Soft bounce off edges
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.vx *= -1
          particle.vx += (Math.random() - 0.5) * 0.015
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.vy *= -1
          particle.vy += (Math.random() - 0.5) * 0.015
        }

        // Occasional subtle direction change
        if (Math.random() < 0.0015) {
          particle.vx += (Math.random() - 0.5) * 0.04
          particle.vy += (Math.random() - 0.5) * 0.04
          const maxVel = 0.15
          particle.vx = Math.max(-maxVel, Math.min(maxVel, particle.vx))
          particle.vy = Math.max(-maxVel, Math.min(maxVel, particle.vy))
        }

        particle.pulse += particle.pulseSpeed
      })

      // Calculate and draw connections - denser web
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const p1 = particlesRef.current[i]
          const p2 = particlesRef.current[j]
          const dx = p2.x - p1.x
          const dy = p2.y - p1.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < connectionDistance) {
            const key = getConnectionKey(i, j)
            currentConnections.add(key)

            // Higher base opacity for more visible connections
            const targetOpacity = Math.pow(1 - distance / connectionDistance, 1.5) * 0.35

            let connection = connectionsRef.current.get(key)
            if (!connection) {
              connection = { from: i, to: j, opacity: 0, targetOpacity }
              connectionsRef.current.set(key, connection)
            }

            // Faster fade in for more responsive connections
            connection.targetOpacity = targetOpacity
            connection.opacity += (connection.targetOpacity - connection.opacity) * 0.08

            if (connection.opacity > 0.01) {
              const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y)
              gradient.addColorStop(0, `rgba(100, 160, 120, ${connection.opacity})`)
              gradient.addColorStop(0.5, `rgba(90, 145, 110, ${connection.opacity * 0.85})`)
              gradient.addColorStop(1, `rgba(100, 160, 120, ${connection.opacity})`)

              ctx.beginPath()
              ctx.moveTo(p1.x, p1.y)
              ctx.lineTo(p2.x, p2.y)
              ctx.strokeStyle = gradient
              ctx.lineWidth = 0.7
              ctx.stroke()
            }
          }
        }
      }

      // Fade out connections that are no longer close - slower fade for lingering effect
      connectionsRef.current.forEach((connection, key) => {
        if (!currentConnections.has(key)) {
          connection.targetOpacity = 0
          connection.opacity += (connection.targetOpacity - connection.opacity) * 0.025

          if (connection.opacity > 0.01) {
            const p1 = particlesRef.current[connection.from]
            const p2 = particlesRef.current[connection.to]

            const gradient = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y)
            gradient.addColorStop(0, `rgba(100, 160, 120, ${connection.opacity})`)
            gradient.addColorStop(1, `rgba(100, 160, 120, ${connection.opacity})`)

            ctx.beginPath()
            ctx.moveTo(p1.x, p1.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.7
            ctx.stroke()
          }

          if (connection.opacity < 0.005) {
            connectionsRef.current.delete(key)
          }
        }
      })

      // Draw particles
      particlesRef.current.forEach((particle) => {
        const pulseIntensity = 0.5 + Math.sin(particle.pulse) * 0.3
        const glowRadius = particle.radius * (3 + Math.sin(particle.pulse) * 1.5)

        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          particle.x,
          particle.y,
          0,
          particle.x,
          particle.y,
          glowRadius * 3
        )
        glowGradient.addColorStop(0, `rgba(100, 160, 120, ${pulseIntensity * 0.45})`)
        glowGradient.addColorStop(0.5, `rgba(100, 160, 120, ${pulseIntensity * 0.12})`)
        glowGradient.addColorStop(1, "rgba(100, 160, 120, 0)")

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, glowRadius * 3, 0, Math.PI * 2)
        ctx.fillStyle = glowGradient
        ctx.fill()

        // Core particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(130, 190, 150, ${pulseIntensity})`
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none opacity-80"
      style={{ zIndex: 0 }}
    />
  )
}

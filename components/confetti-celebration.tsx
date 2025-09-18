"use client"
import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

interface ConfettiCelebrationProps {
  show: boolean
  className?: string
}

export function ConfettiCelebration({ show, className }: ConfettiCelebrationProps) {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string; delay: number }>>(
    [],
  )

  useEffect(() => {
    if (show) {
      const colors = ["#2563EB", "#10B981", "#F59E0B", "#14B8A6", "#EF4444"]
      const newParticles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 2,
      }))
      setParticles(newParticles)

      // Clear particles after animation
      const timer = setTimeout(() => setParticles([]), 3000)
      return () => clearTimeout(timer)
    }
  }, [show])

  if (!show || particles.length === 0) return null

  return (
    <div className={cn("fixed inset-0 pointer-events-none z-50 overflow-hidden", className)}>
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute w-2 h-2 rounded-full animate-bounce"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            backgroundColor: particle.color,
            animationDelay: `${particle.delay}s`,
            animationDuration: "2s",
          }}
        />
      ))}
    </div>
  )
}

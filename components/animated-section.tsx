"use client"

import type { ReactNode } from "react"

interface AnimatedSectionProps {
  children: ReactNode
  delay?: number
}

export function AnimatedSection({ children, delay = 0 }: AnimatedSectionProps) {
  return (
    <div
      style={{
        animation: `fadeInUp 0.8s ease-out forwards`,
        animationDelay: `${delay}s`,
        opacity: 0,
      }}
    >
      {children}
    </div>
  )
}

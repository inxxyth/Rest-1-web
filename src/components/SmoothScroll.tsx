import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'

interface SmoothScrollProps {
  children: React.ReactNode
}

let globalLenis: Lenis | null = null

export function getLenis(): Lenis | null {
  return globalLenis
}

export function scrollTo(position: number, duration?: number) {
  if (globalLenis) {
    globalLenis.scrollTo(position, {
      duration: duration || 1,
      easing: (t: number) => t * (2 - t),
    })
  }
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    
    if (prefersReducedMotion) {
      return
    }

    globalLenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
    })

    const lenis = globalLenis

    const updateScrollTrigger = () => {
      lenis.raf(Date.now())
    }

    gsap.ticker.add(updateScrollTrigger)

    lenis.on('scroll', () => {
      // ScrollTrigger will be updated by the experience component
    })

    return () => {
      gsap.ticker.remove(updateScrollTrigger)
      lenis.destroy()
      globalLenis = null
    }
  }, [])

  return (
    <div ref={containerRef} data-lenis-wrapper>
      {children}
    </div>
  )
}

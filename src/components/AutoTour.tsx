import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { getLenis } from './SmoothScroll'
import './AutoTour.css'

interface AutoTourState {
  isRunning: boolean
  isPaused: boolean
  isCompleted: boolean
  progress: number
}

export default function AutoTour() {
  const [state, setState] = useState<AutoTourState>({
    isRunning: false,
    isPaused: false,
    isCompleted: false,
    progress: 0,
  })
  
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1)
  const tweenRef = useRef<gsap.core.Tween | null>(null)
  const progressRef = useRef(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const hasUserInteractedRef = useRef(false)

  const cleanupTween = useCallback(() => {
    if (tweenRef.current) {
      tweenRef.current.kill()
      tweenRef.current = null
    }
  }, [])

  const updateProgressDisplay = useCallback((progress: number) => {
    progressRef.current = progress
    const percentage = Math.round(progress * 100)
    const statusEl = document.getElementById('tour-status')
    if (statusEl) {
      statusEl.textContent = `Tour progress: ${percentage}%`
    }
    
    if (containerRef.current) {
      containerRef.current.style.setProperty('--tour-progress', `${percentage}`)
    }
  }, [])

  const handleComplete = useCallback(() => {
    setState(prev => ({ ...prev, isRunning: false, isCompleted: true, isPaused: false }))
    cleanupTween()
  }, [cleanupTween])

  const startTour = useCallback(() => {
    const lenis = getLenis()
    if (!lenis) return

    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const duration = speedMultiplier === 1 ? 20 : 10
    
    const currentScroll = lenis.scroll
    
    cleanupTween()
    
    tweenRef.current = gsap.to({ scroll: currentScroll }, {
      scroll: maxScroll,
      duration: duration,
      ease: 'none',
      onUpdate: function() {
        const targetScroll = this.targets()[0].scroll
        lenis.scrollTo(targetScroll, { immediate: true })
        const progress = targetScroll / maxScroll
        updateProgressDisplay(progress)
        
        if (progress >= 0.98) {
          handleComplete()
        }
      },
      onComplete: handleComplete,
    })

    setState({ isRunning: true, isPaused: false, isCompleted: false, progress: 0 })
    updateProgressDisplay(0)
  }, [speedMultiplier, cleanupTween, handleComplete, updateProgressDisplay])

  const pauseTour = useCallback(() => {
    if (tweenRef.current) {
      tweenRef.current.pause()
      setState(prev => ({ ...prev, isPaused: true, isRunning: false }))
    }
  }, [])

  const resumeTour = useCallback(() => {
    if (tweenRef.current && state.isPaused) {
      tweenRef.current.resume()
      setState(prev => ({ ...prev, isPaused: false, isRunning: true }))
    }
  }, [state.isPaused])

  const resetTour = useCallback(() => {
    cleanupTween()
    const lenis = getLenis()
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.5 })
    }
    setState({ isRunning: false, isPaused: false, isCompleted: false, progress: 0 })
    updateProgressDisplay(0)
    hasUserInteractedRef.current = false
  }, [cleanupTween, updateProgressDisplay])

  const toggleSpeed = useCallback(() => {
    setSpeedMultiplier(prev => prev === 1 ? 2 : 1)
  }, [])

  const handleUserInteraction = useCallback(() => {
    if (state.isRunning || state.isPaused) {
      pauseTour()
      hasUserInteractedRef.current = true
    }
  }, [state.isRunning, state.isPaused, pauseTour])

  const handleKeydown = useCallback((e: KeyboardEvent) => {
    const pausingKeys = ['PageUp', 'PageDown', 'Home', 'End', ' ', 'ArrowUp', 'ArrowDown']
    if (pausingKeys.includes(e.key)) {
      handleUserInteraction()
    }
    if (e.key === 'Escape' && (state.isRunning || state.isPaused)) {
      cleanupTween()
      setState(prev => ({ ...prev, isRunning: false, isPaused: false }))
    }
  }, [handleUserInteraction, state.isRunning, state.isPaused, cleanupTween])

  useEffect(() => {
    const abortController = new AbortController()
    
    window.addEventListener('wheel', handleUserInteraction, { passive: true, signal: abortController.signal })
    window.addEventListener('touchstart', handleUserInteraction, { passive: true, signal: abortController.signal })
    window.addEventListener('keydown', handleKeydown, { signal: abortController.signal })
    
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        handleUserInteraction()
      }
    }
    window.addEventListener('click', handleClickOutside, { signal: abortController.signal })

    return () => {
      abortController.abort()
      cleanupTween()
    }
  }, [handleUserInteraction, handleKeydown, cleanupTween])

  useEffect(() => {
    return () => {
      cleanupTween()
    }
  }, [cleanupTween])

  const getButtonLabel = () => {
    if (state.isCompleted) return 'Replay'
    if (state.isPaused) return 'Resume'
    if (state.isRunning) return 'Pause'
    return 'Start Tour'
  }

  const handleButtonClick = () => {
    if (state.isCompleted) {
      resetTour()
      setTimeout(startTour, 100)
    } else if (state.isRunning) {
      pauseTour()
    } else if (state.isPaused) {
      resumeTour()
    } else {
      startTour()
    }
  }

  const showRestart = state.progress > 0.02 && !state.isRunning && !state.isPaused

  return (
    <div 
      ref={containerRef}
      className="auto-tour-control"
      role="group"
      aria-label="Auto tour controls"
    >
      <div className="auto-tour-progress">
        <div className="auto-tour-progress-bar">
          <div 
            className="auto-tour-progress-fill"
            style={{ width: `${progressRef.current * 100}%` }}
          />
        </div>
        <span className="auto-tour-percentage">{Math.round(progressRef.current * 100)}%</span>
      </div>
      
      <div className="auto-tour-buttons">
        <button
          onClick={handleButtonClick}
          className="auto-tour-button"
          aria-label={getButtonLabel()}
        >
          {getButtonLabel()}
        </button>
        
        {(state.isRunning || state.isPaused || state.isCompleted) && (
          <>
            <button
              onClick={toggleSpeed}
              className="auto-tour-speed"
              aria-label={`Toggle speed: ${speedMultiplier}x`}
            >
              {speedMultiplier}×
            </button>
            
            {showRestart && (
              <button
                onClick={resetTour}
                className="auto-tour-restart"
                aria-label="Restart tour"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>
      
      <div id="tour-status" className="sr-only" aria-live="polite" />
    </div>
  )
}

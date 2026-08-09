import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DAMPING_FACTOR = 0.15
const SEEK_THRESHOLD = 0.016


interface ScrollVideoProps {
  src: string
  onDurationLoaded?: (duration: number) => void
}

export default function ScrollVideo({ src, onDurationLoaded }: ScrollVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [bufferedProgress, setBufferedProgress] = useState(0)
  const [hasError, setHasError] = useState(false)
  
  const targetTimeRef = useRef(0)
  const currentTimeRef = useRef(0)
  const isSeekingRef = useRef(false)
  const rafIdRef = useRef<number | null>(null)
  const durationRef = useRef(0)

  const updatePlayback = useCallback(() => {
    const video = videoRef.current
    if (!video || !durationRef.current) return

    const delta = targetTimeRef.current - currentTimeRef.current
    
    if (Math.abs(delta) < SEEK_THRESHOLD) {
      currentTimeRef.current = targetTimeRef.current
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
        rafIdRef.current = null
      }
      isSeekingRef.current = false
      return
    }

    const easedDelta = delta * DAMPING_FACTOR
    const newTime = currentTimeRef.current + easedDelta

    currentTimeRef.current = newTime

    if (Math.abs(delta) > SEEK_THRESHOLD && !isSeekingRef.current) {
      isSeekingRef.current = true
      video.currentTime = newTime
    } else if (isSeekingRef.current) {
      video.currentTime = newTime
    }

    rafIdRef.current = requestAnimationFrame(updatePlayback)
  }, [])

  const scheduleUpdate = useCallback(() => {
    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(updatePlayback)
    }
  }, [updatePlayback])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleLoadedMetadata = () => {
      durationRef.current = video.duration
      setIsLoaded(true)
      onDurationLoaded?.(video.duration)
      
      const ctx = gsap.context(() => {
        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const progress = self.progress
            targetTimeRef.current = progress * durationRef.current
            scheduleUpdate()
          },
        })
      }, containerRef)

      return () => ctx.revert()
    }

    const handleProgress = () => {
      if (video.buffered.length > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1)
        setBufferedProgress(bufferedEnd / video.duration)
      }
    }

    const handleSeeked = () => {
      isSeekingRef.current = false
    }

    const handleError = () => {
      setHasError(true)
    }

    const handleMouseMove = (e: MouseEvent) => {
      if ('ontouchstart' in window) return
      
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) {
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
        
        gsap.to(video, {
          x: x * 10,
          y: y * 10,
          duration: 0.5,
          ease: 'power2.out',
        })
      }
    }

    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('progress', handleProgress)
    video.addEventListener('seeked', handleSeeked)
    video.addEventListener('error', handleError)
    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('progress', handleProgress)
      video.removeEventListener('seeked', handleSeeked)
      video.removeEventListener('error', handleError)
      window.removeEventListener('mousemove', handleMouseMove)
      
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [src, onDurationLoaded, scheduleUpdate])

  useEffect(() => {
    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current)
      }
    }
  }, [])

  return (
    <div 
      ref={containerRef} 
      className="fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-[#1A1A1A] flex items-center justify-center z-10">
          <div className="w-full max-w-xs px-8">
            <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#C9A962]"
                style={{ width: `${bufferedProgress * 100}%` }}
              />
            </div>
            <p className="text-white/40 text-xs mt-3 text-center tracking-widest uppercase">
              Loading Experience
            </p>
          </div>
        </div>
      )}
      
      {hasError && (
        <div className="absolute inset-0 bg-[#1A1A1A] flex items-center justify-center z-10">
          <p className="text-white/60 text-sm">Unable to load video</p>
        </div>
      )}

      <video
        ref={videoRef}
        src={src}
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        controlsList="nodownload nofullscreen noremoteplayback"
      />
    </div>
  )
}

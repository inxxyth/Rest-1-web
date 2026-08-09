import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowDown, ChefHat, Flame, UtensilsCrossed, Sparkles, ExternalLink } from 'lucide-react'
import ScrollVideo from '../components/ScrollVideo'
import SmoothScroll from '../components/SmoothScroll'
import AutoTour from '../components/AutoTour'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)

const VIDEO_PATH = '/media/Camera_moving_over_restaurant_food_202608080047.mp4'

const CHAPTERS = [
  {
    id: 'canvas',
    number: '01',
    title: 'The Canvas',
    subtitle: 'Where anticipation begins',
    description: 'An empty plate is not absence—it is possibility. The pristine white surface awaits its transformation into art.',
    icon: Sparkles,
  },
  {
    id: 'artisan',
    number: '02',
    title: 'The Artisan',
    subtitle: 'Hands that craft excellence',
    description: 'Every cut, every fold, every placement carries decades of mastery. This is where technique becomes poetry.',
    icon: ChefHat,
  },
  {
    id: 'alchemy',
    number: '03',
    title: 'The Alchemy',
    subtitle: 'Heat meets transformation',
    description: 'Fire and timing converge. Ingredients surrender their raw form to become something transcendent.',
    icon: Flame,
  },
  {
    id: 'composition',
    number: '04',
    title: 'The Composition',
    subtitle: 'Precision as art form',
    description: 'Each element finds its place through calculated intention. The golden ratio guides the hand.',
    icon: UtensilsCrossed,
  },
  {
    id: 'experience',
    number: '05',
    title: 'The Experience',
    subtitle: 'A sensory invitation',
    description: 'The final presentation—where visual narrative meets memory. This is the moment we craft.',
    icon: Sparkles,
  },
]

export default function Experience() {
  const [activeChapter, setActiveChapter] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const chapterRefs = useRef<(HTMLElement | null)[]>([])
  const navRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      CHAPTERS.forEach((_, index) => {
        const el = chapterRefs.current[index]
        if (!el) return

        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) {
              setActiveChapter(index)
            }
          },
        })
      })

      if (navRef.current) {
        gsap.to(navRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        })
      }

      const heroTitle = document.querySelector('.hero-title')
      const heroSubcopy = document.querySelector('.hero-subcopy')
      
      if (heroTitle && heroSubcopy) {
        gsap.from(heroTitle, {
          y: 60,
          opacity: 0,
          duration: 1.4,
          ease: 'power3.out',
          delay: 0.3,
        })
        
        gsap.from(heroSubcopy, {
          y: 40,
          opacity: 0,
          duration: 1.4,
          ease: 'power3.out',
          delay: 0.5,
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const handleDurationLoaded = () => {}

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <SmoothScroll>
      <div ref={containerRef} className="experience-container">
        <ScrollVideo src={VIDEO_PATH} onDurationLoaded={handleDurationLoaded} />
        
        <nav ref={navRef} className="chapter-navigation" aria-label="Chapter navigation">
          <div className="nav-line" aria-hidden="true" />
          {CHAPTERS.map((chapter, index) => {
            const Icon = chapter.icon
            const isActive = index === activeChapter
            return (
              <button
                key={chapter.id}
                className={`nav-chapter ${isActive ? 'active' : ''}`}
                onClick={() => {
                  const el = chapterRefs.current[index]
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
                  }
                }}
                aria-label={`Go to ${chapter.title}`}
                aria-current={isActive ? 'step' : undefined}
              >
                <span className="nav-icon">
                  <Icon width={14} height={14} />
                </span>
                <span className="nav-number">{chapter.number}</span>
                <span className="nav-label">{chapter.title}</span>
              </button>
            )
          })}
        </nav>

        <div className="scroll-progress" aria-hidden="true">
          <div className="progress-track">
            <div className="progress-fill" style={{ '--chapter': activeChapter + 1 } as React.CSSProperties} />
          </div>
        </div>

        <main className="content-wrapper">
          <section className="hero-section">
            <div className="hero-content">
              <h1 className="hero-title">
                <span className="title-line">Where Cinema</span>
                <span className="title-line gold-accent">Meets Cuisine</span>
              </h1>
              <p className="hero-subcopy">
                Tableau Culinaire crafts immersive visual narratives for the world's most discerning culinary institutions.
              </p>
              <div className="hero-cta-group">
                <a href="#contact" className="btn btn-primary">Reserve a Consultation</a>
                <div className="scroll-indicator">
                  <ArrowDown width={16} height={16} />
                  <span>Begin Journey</span>
                </div>
              </div>
            </div>
            
            <svg className="blueprint-overlay" viewBox="0 0 400 400" aria-hidden="true">
              <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(201,169,98,0.15)" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="80" fill="none" stroke="rgba(201,169,98,0.2)" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="40" fill="none" stroke="rgba(201,169,98,0.3)" strokeWidth="0.5" />
              <line x1="200" y1="80" x2="200" y2="320" stroke="rgba(201,169,98,0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
              <line x1="80" y1="200" x2="320" y2="200" stroke="rgba(201,169,98,0.1)" strokeWidth="0.5" strokeDasharray="4 4" />
              <path d="M200 80 Q280 120 320 200" fill="none" stroke="rgba(201,169,98,0.2)" strokeWidth="0.5" />
            </svg>
          </section>

          {CHAPTERS.map((chapter, index) => {
            const Icon = chapter.icon
            return (
              <section
                key={chapter.id}
                ref={(el) => { chapterRefs.current[index] = el }}
                className="chapter-section"
                data-chapter={index + 1}
              >
                <div className="chapter-content">
                  <div className="chapter-header">
                    <span className="course-label">Course {chapter.number}</span>
                    <Icon className="chapter-icon" width={24} height={24} />
                  </div>
                  <h2 className="chapter-title">
                    <span className="title-word">{chapter.title}</span>
                  </h2>
                  <p className="chapter-subtitle">{chapter.subtitle}</p>
                  <p className="chapter-description">{chapter.description}</p>
                  
                  <div className="measurement-viz" aria-hidden="true">
                    <div className="measure-line horizontal" />
                    <div className="measure-line vertical" />
                    <div className="measure-point" style={{ '--delay': index * 0.1 } as React.CSSProperties} />
                  </div>
                </div>
              </section>
            )
          })}

          <section id="contact" className="final-section">
            <div className="final-content">
              <div className="final-badge">Tableau Culinaire</div>
              <h2 className="final-headline">Your Story,<br /><span className="gold-accent">Perfectly Plated</span></h2>
              <p className="final-copy">
                We partner with Michelin-starred restaurants, luxury hotel groups, and premium food brands to create cinematic narratives that captivate and convert.
              </p>
              <div className="final-cta-group">
                <button className="btn btn-primary btn-large">Begin Your Commission</button>
                <Link to="/prompt/" className="btn btn-secondary">
                  View Production Notes
                  <ExternalLink width={14} height={14} />
                </Link>
              </div>
              <button onClick={scrollToTop} className="return-link">
                Return to Table
                <ArrowDown width={14} height={14} className="rotate-180" />
              </button>
            </div>
          </section>
        </main>

        <AutoTour />
      </div>
    </SmoothScroll>
  )
}

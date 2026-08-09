import { Link } from 'react-router-dom'
import { ArrowLeft, Copy, Check } from 'lucide-react'
import { useState } from 'react'

export default function PromptPage() {
  const [copied, setCopied] = useState(false)

  const reconstructionPrompt = `TABLEAU CULINAIRE — RECONSTRUCTION PROMPT
=====================================

VIDEO ASSET:
- Filename: Camera_moving_over_restaurant_food_202608080047.mp4
- Path: /public/media/Camera_moving_over_restaurant_food_202608080047.mp4
- Browser reference: /media/Camera_moving_over_restaurant_food_202608080047.mp4
- Duration: Read dynamically from loadedmetadata (do not hardcode)

BRAND IDENTITY:
- Name: Tableau Culinaire
- Tagline: "Where Cinema Meets Cuisine"
- Product: Premium culinary content studio specializing in cinematic food storytelling for Michelin-starred restaurants and luxury hospitality brands
- Conversion Goal: Drive inquiry form submissions from high-end restaurant groups and hotel chains

COLOR PALETTE:
- Cream: #F5F0EB (primary text, highlights)
- Charcoal: #1A1A1A (backgrounds, deep shadows)
- Gold: #C9A962 (accents, CTAs, progress indicators)
- Burgundy: #722F37 (secondary accent, hover states)
- Sage: #8A9A7B (subtle organic touches)
- Warm Gray: #8B8680 (supporting text)

TYPOGRAPHY:
- Display: Playfair Display (or Georgia serif fallback) — headlines, chapter titles
- Body: Inter (or system sans-serif) — body copy, navigation, UI elements
- Scale: Hero H1 4rem+, Chapter H2 2.5rem+, Body 1rem, Caption 0.75rem

NAVIGATION SYSTEM:
- Inspired by restaurant menu cards / tasting menu progression
- Fixed left-side vertical navigation with chapter markers
- Each marker shows a numbered course (01–05) with subtle line connector
- Active chapter highlighted in gold with expanded label

NARRATIVE CHAPTERS (5 total):
1. THE CANVAS — Opening: Empty plate as artistic canvas, anticipation
2. THE ARTISAN — Chef's hands preparing ingredients, craftsmanship
3. THE ALCHEMY — Cooking process: heat, transformation, steam
4. THE COMPOSITION — Plating as art form, precision arrangement
5. THE EXPERIENCE — Final dish presentation, sensory invitation

HERO SECTION:
- Headline: "Where Cinema Meets Cuisine"
- Subcopy: "Tableau Culinaire crafts immersive visual narratives for the world's most discerning culinary institutions."
- Primary CTA: "Reserve a Consultation"
- Secondary: Scroll indicator or "Begin Journey"

SIGNATURE MOTION BEHAVIORS:
1. Scroll-scrubbed video playback with exponential damping (0.15 factor)
2. Chapter text reveals via mask/clip animations synced to scroll position
3. Parallax on desktop mouse movement (subtle 10px displacement)
4. SVG measurement lines animating like kitchen blueprints
5. Progress counter incrementing through chapters (Course 01 → Course 05)
6. Gold accent color transitions between chapters

SVG VISUALIZATION:
- Blueprint-style plate diagram showing composition ratios (golden ratio spirals)
- Animated leader lines pointing to key plating elements
- Temperature/timeline gauge showing cooking progression

INTERACTIVE ELEMENT:
- Hover-sensitive "ingredient hotspot" markers that reveal sourcing details
- Clickable reservation CTA with smooth scroll-to-form behavior

FINAL COMMERCIAL CLIMAX:
- Full-screen final frame of plated dish
- Overlay: "Your Story, Perfectly Plated"
- Primary CTA: "Begin Your Commission" (links to contact/inquiry)
- Secondary: Link back to top ("Return to Table")

TECHNICAL STACK:
- React 19 + TypeScript
- Vite with @tailwindcss/vite
- GSAP + ScrollTrigger for scroll-linked animations
- Lenis for smooth scrolling (driven via GSAP ticker)
- react-router-dom for routing (/ and /prompt/)
- lucide-react for icons
- Native HTML video element (no canvas rendering)

SCROLL VIDEO ENGINE REQUIREMENTS:
- Fixed full-viewport video behind interface
- object-fit: cover, muted, playsInline, preload="auto"
- Read duration from loadedmetadata event
- Map document scroll progress to video.currentTime
- Use requestAnimationFrame loop with exponential damping
- Frame-rate-independent easing toward target time
- Never queue multiple seeks; retain only newest target
- Handle seeked events to drain pending seeks
- Include loading overlay with buffered progress bar
- Desktop mouse parallax (disabled on touch)
- Respect prefers-reduced-motion
- StrictMode-safe (no src removal on cleanup)

SMOOTH SCROLLING (Lenis):
- Single RAF loop via GSAP ticker (no duplicate loops)
- Forward scroll events to ScrollTrigger.update
- Preserve keyboard navigation and accessibility
- Reset cleanly on route changes
- Disable under prefers-reduced-motion
- Export imperative scrollTo API for Auto Tour

AUTO TOUR CONTROL:
- Fixed bottom-right control panel
- States: Start Tour → Pause → Resume → Replay
- Live percentage display
- Speed toggle: 1× (20s full page) / 2× (10s full page)
- Restart button appears after 2% progress when stopped
- Linear GSAP tween driving Lenis scrollTo
- Pauses on: wheel, touch, pointer drag outside, PageUp/Down/Home/End/Space/arrows
- Escape stops without resetting position
- Route changes kill active tweens
- No re-renders on every frame (use refs/CSS custom properties)
- aria-live status region for accessibility

PAGE STRUCTURE (~500vh total):
- Hero: 100vh — headline, subcopy, primary CTA
- Chapter 1–5: ~80vh each — synchronized typography, annotations
- Final CTA section: 100vh — climax, conversion form link
- Navigation persists throughout

ACCESSIBILITY REQUIREMENTS:
- Semantic HTML (nav, main, section, article, footer)
- Keyboard-operable controls with visible focus
- Sufficient contrast (cream on charcoal passes WCAG AA)
- Decorative elements aria-hidden
- Reduced motion support
- No focus traps
- Real buttons/links for interactions

COPY TONE:
- Editorial, concise, credible
- Specific to culinary/artisanal craft
- No lorem ipsum or generic marketing language
- Commercially qualified claims (no false certifications)

RESPONSIVE DESIGN:
- Desktop: Full navigation, parallax enabled
- Mobile: Collapsed navigation, larger touch targets, no parallax
- No horizontal overflow at any breakpoint
- Typography scales appropriately

RECONSTRUCTION NOTES:
- Video is the spatial world; interface annotates without obscuring
- Motion must feel continuous, cinematic, physically motivated
- Avoid: floating UI cards, excessive glassmorphism, gradient blobs, template layouts
- Interface evolves with film stages; do not place unrelated animations
- All GSAP contexts must clean up properly on unmount`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(reconstructionPrompt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="min-h-screen bg-[#1A1A1A] text-[#F5F0EB]">
      <div className="fixed inset-0 bg-gradient-to-b from-[#1A1A1A] via-[#1A1A1A]/95 to-[#1A1A1A] pointer-events-none" />
      
      <main className="relative z-10 min-h-screen">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#1A1A1A]/90 backdrop-blur">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 text-sm hover:text-[#C9A962] transition-colors">
              <ArrowLeft width={16} height={16} />
              <span>Back to Experience</span>
            </Link>
            <h1 className="text-lg font-medium tracking-wide">Prompt Archive</h1>
            <div className="w-20" />
          </div>
        </header>

        {/* Content */}
        <div className="pt-24 pb-16 px-6">
          <div className="max-w-4xl mx-auto">
            {/* Brand Brief Section */}
            <section className="mb-12">
              <h2 className="text-2xl font-serif mb-6 text-[#C9A962]">Brand & Art Direction Brief</h2>
              
              <div className="space-y-6 text-sm leading-relaxed text-white/80">
                <div>
                  <h3 className="font-medium text-white mb-2">Brand Identity</h3>
                  <p><strong>Name:</strong> Tableau Culinaire</p>
                  <p><strong>Tagline:</strong> "Where Cinema Meets Cuisine"</p>
                  <p><strong>Product:</strong> Premium culinary content studio specializing in cinematic food storytelling for Michelin-starred restaurants and luxury hospitality brands</p>
                  <p><strong>Conversion Goal:</strong> Drive inquiry form submissions from high-end restaurant groups and hotel chains</p>
                </div>

                <div>
                  <h3 className="font-medium text-white mb-2">Video Asset</h3>
                  <p><strong>Filename:</strong> Camera_moving_over_restaurant_food_202608080047.mp4</p>
                  <p><strong>Path:</strong> /public/media/Camera_moving_over_restaurant_food_202608080047.mp4</p>
                  <p><strong>Browser Reference:</strong> /media/Camera_moving_over_restaurant_food_202608080047.mp4</p>
                </div>

                <div>
                  <h3 className="font-medium text-white mb-2">Color Palette</h3>
                  <ul className="grid grid-cols-2 gap-2 text-xs">
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#F5F0EB]" /> Cream #F5F0EB</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#1A1A1A] border border-white/20" /> Charcoal #1A1A1A</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#C9A962]" /> Gold #C9A962</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#722F37]" /> Burgundy #722F37</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#8A9A7B]" /> Sage #8A9A7B</li>
                    <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#8B8680]" /> Warm Gray #8B8680</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Reconstruction Prompt */}
            <section className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-serif text-[#C9A962]">Reconstruction Prompt</h2>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F5F0EB] bg-white/5 hover:bg-white/10 border border-white/10 rounded transition-colors"
                >
                  {copied ? <Check width={14} height={14} /> : <Copy width={14} height={14} />}
                  {copied ? 'Copied' : 'Copy Prompt'}
                </button>
              </div>
              
              <div className="bg-white/5 border border-white/10 rounded-lg p-6 overflow-hidden">
                <pre className="text-xs leading-relaxed text-white/70 whitespace-pre-wrap font-mono max-h-[600px] overflow-y-auto">
                  {reconstructionPrompt}
                </pre>
              </div>
            </section>

            {/* Stack Details */}
            <section>
              <h2 className="text-2xl font-serif mb-4 text-[#C9A962]">Technical Stack</h2>
              <ul className="grid grid-cols-2 gap-3 text-sm text-white/80">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  React 19 + TypeScript
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  Vite + @tailwindcss/vite
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  GSAP + ScrollTrigger
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  Lenis Smooth Scrolling
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  react-router-dom
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A962]" />
                  Native HTML Video
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}

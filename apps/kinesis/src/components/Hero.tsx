import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { cn } from '@free-react-templates/ui'
import { heroSlides } from '../data'

const SLIDE_INTERVAL_MS = 6000

/* Full-viewport hero slider: high-resolution fitness photography under a deep navy
   overlay, with an eyebrow, athletic italic uppercase headline, subtext and a
   rounded-full pill "Take A Tour Now" button. Navigation is a vertical stack of sleek bars
   on the right edge; the slider auto-advances. */
export function Hero() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrent((value) => (value + 1) % heroSlides.length)
    }, SLIDE_INTERVAL_MS)
    return () => window.clearInterval(timer)
  }, [])

  const slide = heroSlides[current]!

  return (
    <section
      id="home"
      aria-label="Featured highlights"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
        style={{ backgroundImage: `url(${slide.image})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/75 to-ink/60" aria-hidden="true" />

      <div className="relative mx-auto w-full max-w-7xl px-5 lg:px-8 pt-20">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-blue-500/20 border border-blue-400/30 px-4 py-1 text-xs font-bold uppercase tracking-[2px] text-blue-300 backdrop-blur-sm">
            {slide.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold uppercase italic leading-[1.08] text-white md:text-[64px] tracking-tight">
            {slide.title}
          </h1>
          <p className="mt-6 max-w-xl text-base md:text-lg text-slate-300 leading-relaxed font-light">
            {slide.subtitle}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 items-center">
            <a href="#classes" className="btn-pill inline-flex items-center gap-2">
              Take A Tour Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#about" className="btn-pill-outline">
              Learn More
            </a>
          </div>
        </div>
      </div>

      <div
        className="absolute right-5 top-1/2 z-10 flex -translate-y-1/2 flex-col items-center gap-4 lg:right-8"
        aria-label="Slides"
      >
        {heroSlides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            aria-current={index === current ? 'true' : undefined}
            onClick={() => setCurrent(index)}
            className={cn(
              'h-1 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400',
              index === current ? 'w-10 bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.8)]' : 'w-5 bg-white/50 hover:bg-white',
            )}
          />
        ))}
      </div>
    </section>
  )
}

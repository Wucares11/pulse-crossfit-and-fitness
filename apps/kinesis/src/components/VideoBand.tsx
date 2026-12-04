import { useEffect, useState } from 'react'
import { Play, Quote, X } from 'lucide-react'
import { successQuotes, videoDetails } from '../data'

/* Blue-striped video band: pulsing circular play button, white heading,
   a video thumbnail and two member success quotes. Clicking either play button
   opens an embedded video modal. */
export function VideoBand() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <section aria-label="Members success stories" className="relative overflow-hidden py-20">
      <div className="stripe-video absolute inset-0" aria-hidden="true" />
      <div className="relative z-10 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <button
            type="button"
            aria-label="Play video"
            onClick={() => setIsOpen(true)}
            className="relative flex h-[60px] w-[60px] cursor-pointer items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:border-primary hover:text-primary"
          >
            <span
              className="absolute inset-0 rounded-full bg-[rgba(225,25,62,0.4)] animate-ping"
              aria-hidden="true"
            />
            <Play className="relative h-[30px] w-[30px] fill-current" aria-hidden="true" />
          </button>
          <span className="mt-6 text-[13px] font-bold uppercase tracking-wide text-white/80">
            Watch Our Stories
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-white lg:text-[34px]">
            Members Success Stories
          </h2>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative h-[400px] overflow-hidden rounded">
            <img
              src={videoDetails.thumbnail}
              alt={videoDetails.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
              <button
                type="button"
                aria-label="Play member video"
                onClick={() => setIsOpen(true)}
                className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border border-white/70 text-white transition-colors hover:border-primary hover:bg-primary/20"
              >
                <Play className="h-6 w-6 fill-current" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className="space-y-8">
            {successQuotes.map((quote) => (
              <figure key={quote}>
                <Quote className="h-8 w-8 text-primary" aria-hidden="true" />
                <blockquote className="mt-3 font-display text-2xl font-semibold leading-snug text-white md:text-[28px]">
                  &ldquo;{quote}&rdquo;
                </blockquote>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={videoDetails.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-slate-950 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close video"
              onClick={() => setIsOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-ink/80 text-white transition-colors hover:bg-primary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="aspect-video w-full">
              <iframe
                src={videoDetails.embedUrl}
                title={videoDetails.title}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

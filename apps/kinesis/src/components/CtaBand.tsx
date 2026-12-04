import { ArrowRight } from 'lucide-react'

/* Centered call-to-action band: electric blue eyebrow, uppercase heading and a rounded pill
   button. */
export function CtaBand() {
  return (
    <section aria-label="Join Pulse Crossfit" className="mx-auto max-w-7xl px-5 py-16 text-center lg:px-8">
      <span className="text-[13px] font-bold uppercase tracking-wider text-primary">
        Join Us Now
      </span>
      <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-heading lg:text-[36px]">
        Join Our Free Workout Training With Pulse Crossfit
      </h2>
      <div className="mt-8 flex justify-center">
        <a href="#contact" className="btn-pill inline-flex items-center gap-2">
          Join Now
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

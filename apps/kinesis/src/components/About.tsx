import { aboutPoints } from '../data'

/* Two-column about section: image on the left, electric blue eyebrow + uppercase
   heading + paragraph + three icon list items on the right. */
export function About() {
  return (
    <section
      id="about"
      aria-label="About Pulse Crossfit"
      className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=800&q=80"
            alt="Athlete training at the Pulse Crossfit studio"
            className="h-[480px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
        </div>
        <div>
          <span className="text-[13px] font-bold uppercase tracking-wider text-primary">
            Information About Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-heading lg:text-[36px]">
            Pulse Crossfit A Functional <span className="text-primary">Workout</span> Training Center
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600 text-base">
            At Pulse Crossfit, we believe elite fitness is built on relentless discipline, expert coaching,
            and an inspiring community. Our world-class facility is equipped with top-tier gear, Olympic lifting
            platforms, and specialized athletic conditioning programs tailored for every fitness level.
          </p>
          <ul className="mt-8 space-y-4">
            {aboutPoints.map((point) => (
              <li key={point.label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20">
                  <point.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-display text-lg font-bold uppercase tracking-wide text-heading">
                  {point.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

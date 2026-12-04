import { ArrowRight } from 'lucide-react'
import { cn } from '@free-react-templates/ui'
import { classItems } from '../data'

/* Six workout-class cards. Each card features an electric blue price badge that
   slides in on hover, and a sleek title band. */
export function Classes() {
  return (
    <section
      id="classes"
      aria-label="Workout classes"
      className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24"
    >
      <div className="text-center">
        <span className="text-[13px] font-bold uppercase tracking-wider text-primary">
          Our Classes
        </span>
        <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-heading lg:text-[36px]">
          Pulse Workout Classes
        </h2>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {classItems.map((item) => (
          <article
            key={item.title}
            className="group relative overflow-hidden rounded-2xl bg-slate-900 shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/20"
          >
            <div className="h-[360px] overflow-hidden">
              <img
                src={item.image}
                alt={`${item.title} class`}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60" />

            <span
              className={cn(
                'absolute right-[-100px] top-6 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-1.5 font-display text-lg font-extrabold italic text-white shadow-lg shadow-blue-500/30 transition-all duration-300',
                'group-hover:right-6',
              )}
            >
              {item.price}
            </span>

            <div className="absolute bottom-0 inset-x-0 p-6 flex items-center justify-between">
              <h3 className="font-display text-2xl font-black italic uppercase text-white group-hover:text-blue-400 transition-colors">
                {item.title}
              </h3>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:bg-blue-600">
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href="#classes"
          className="btn-pill-outline !text-slate-800 !border-blue-600 hover:!bg-blue-50 hover:!text-blue-600 inline-flex items-center gap-2"
        >
          View All Classes
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

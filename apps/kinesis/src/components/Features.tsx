import { features } from '../data'

/* Three membership-feature cards, each with an electric blue icon container, an
   uppercase title and a short blurb. */
export function Features() {
  return (
    <section
      aria-label="Free fitness features"
      className="mx-auto max-w-7xl px-5 pb-16 lg:px-8 lg:pb-24"
    >
      <div className="grid gap-8 md:grid-cols-3">
        {features.map((feature) => (
          <article
            key={feature.title}
            className="group rounded-2xl border border-slate-200/80 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-500/10"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 transition-transform duration-300 group-hover:scale-110">
              <feature.icon className="h-8 w-8" aria-hidden="true" />
            </span>
            <h3 className="mt-6 font-display text-xl font-bold uppercase text-heading">
              {feature.title}
            </h3>
            <p className="mt-3 leading-relaxed text-slate-600 text-sm">{feature.blurb}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

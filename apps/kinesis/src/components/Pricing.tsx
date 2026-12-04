import { Check } from 'lucide-react'
import { plans } from '../data'

/* Three pricing plan cards: name, large electric blue price, check-list of five
   features and a rounded-full pill "Get Started" button. */
export function Pricing() {
  return (
    <section id="pricing" aria-label="Pricing plans" className="bg-slate-50/80 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <span className="text-[13px] font-bold uppercase tracking-wider text-primary">
            Our Pricing
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-heading lg:text-[36px]">
            Pricing &amp; Packages
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {plans.map((plan, index) => {
            const isFeatured = index === 1
            return (
              <article
                key={plan.name}
                className={`relative flex flex-col justify-between rounded-3xl bg-white p-8 text-center transition-all duration-300 hover:-translate-y-1.5 ${
                  isFeatured
                    ? 'border-2 border-blue-500 shadow-xl shadow-blue-500/15'
                    : 'border border-slate-200 shadow-sm hover:shadow-xl'
                }`}
              >
                {isFeatured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-md">
                    Most Popular
                  </span>
                )}
                <div>
                  <p className="text-sm font-bold uppercase tracking-[1px] text-slate-900">{plan.name}</p>
                  <p className="mt-4 font-display text-5xl font-extrabold text-blue-600">
                    <sup className="mr-1 text-2xl font-normal text-slate-400">$</sup>
                    {plan.price}
                  </p>
                  <ul className="mt-8 space-y-3 text-left">
                    {plan.featuresList.map((feature) => (
                      <li key={feature} className="flex items-center gap-3 px-4 py-2 rounded-xl bg-slate-50/60">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="text-sm font-medium text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-8">
                  <a href="#contact" className="btn-pill w-full text-center">
                    Get Started
                  </a>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

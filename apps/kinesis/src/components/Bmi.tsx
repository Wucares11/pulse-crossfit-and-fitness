import { useState } from 'react'
import type { FormEvent } from 'react'
import { cn } from '@free-react-templates/ui'

type Unit = 'Standard' | 'Metric'

const UNITS = ['Standard', 'Metric'] as const

/* BMI calculator: Standard/Metric rounded pill tabs over a dark navy panel with
   height + weight inputs. The BMI is computed client-side on submit. */
export function Bmi() {
  const [unit, setUnit] = useState<Unit>('Standard')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [result, setResult] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const h = Number(height)
    const w = Number(weight)
    if (h <= 0 || w <= 0 || !Number.isFinite(h) || !Number.isFinite(w)) {
      setResult('Please enter your height and weight to calculate your BMI.')
      return
    }
    const bmi = unit === 'Metric' ? w / (h / 100) ** 2 : (703 * w) / h ** 2
    setResult(`Your BMI is ${bmi.toFixed(1)}.`)
  }

  return (
    <section aria-label="BMI calculator" className="pb-16 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="text-center">
          <span className="text-[13px] font-bold uppercase tracking-wider text-primary">
            Get Your Body Max Index
          </span>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase text-heading lg:text-[36px]">
            What is Your BMI
          </h2>
        </div>

        <div className="mx-auto mt-10 max-w-3xl">
          <div role="tablist" aria-label="BMI units" className="flex justify-center gap-2 p-1.5 bg-slate-900/40 rounded-full max-w-xs mx-auto border border-slate-700/50">
            {UNITS.map((value) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={unit === value}
                onClick={() => setUnit(value)}
                className={cn(
                  'flex-1 py-2 text-xs font-bold uppercase rounded-full transition-all duration-300',
                  unit === value
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/30'
                    : 'text-slate-400 hover:text-white',
                )}
              >
                {value}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            className="mt-6 rounded-3xl bg-slate-950 p-8 shadow-2xl border border-slate-800 md:p-12"
          >
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="bmi-height"
                    className="mb-2.5 block font-display text-base font-bold uppercase italic text-white"
                  >
                    Your Height{' '}
                    <span className="font-sans normal-case text-slate-400">
                      ({unit === 'Standard' ? 'inches' : 'cm'})
                    </span>
                  </label>
                  <input
                    id="bmi-height"
                    type="number"
                    value={height}
                    onChange={(event) => setHeight(event.target.value)}
                    placeholder={unit === 'Standard' ? 'e.g. 70' : 'e.g. 175'}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bmi-weight"
                    className="mb-2.5 block font-display text-base font-bold uppercase italic text-white"
                  >
                    Your Weight{' '}
                    <span className="font-sans normal-case text-slate-400">
                      ({unit === 'Standard' ? 'lbs' : 'kg'})
                    </span>
                  </label>
                  <input
                    id="bmi-weight"
                    type="number"
                    value={weight}
                    onChange={(event) => setWeight(event.target.value)}
                    placeholder={unit === 'Standard' ? 'e.g. 150' : 'e.g. 70'}
                    className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-white placeholder:text-slate-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-8">
                <button type="submit" className="btn-pill">
                  Calculate BMI
                </button>
              </div>
              {result && (
                <div role="status" className="mt-6 rounded-2xl bg-blue-950/60 border border-blue-800/60 p-4 font-display text-lg font-bold text-blue-200">
                  {result}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

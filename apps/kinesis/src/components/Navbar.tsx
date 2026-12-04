import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@free-react-templates/ui'
import { navLinks } from '../data'

/* Transparent navbar overlaid on the hero (solid #090e1a on mobile).
   Desktop links uppercase with an electric blue active state; mobile toggle opens a
   dark drop-down panel with the same links plus the CTA. */
export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="absolute inset-x-0 top-10 z-40">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8"
      >
        <a href="#home" className="text-xl font-extrabold uppercase tracking-wider text-white">
          Pulse <span className="text-primary">Crossfit</span> &amp; Fitness
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className={cn(
                  'relative px-4 py-4 text-xs font-bold uppercase tracking-[2px] text-white transition-colors hover:text-blue-400',
                  link.active &&
                    'text-blue-400 after:absolute after:inset-x-4 after:-bottom-1 after:h-0.5 after:bg-blue-500 after:shadow-[0_0_8px_rgba(37,99,235,0.8)]',
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="btn-pill"
          >
            Become A Member
          </a>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
          className="text-white md:hidden p-2 hover:text-blue-400 transition-colors"
        >
          <Menu className="h-7 w-7" aria-hidden="true" />
        </button>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full bg-ink/95 backdrop-blur-md px-5 py-6 md:hidden border-t border-slate-800 shadow-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold uppercase tracking-wide text-white">Menu</p>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="text-white hover:text-blue-400 p-1"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <ul className="mt-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    'block py-2 text-xs font-bold uppercase tracking-[2px] text-white transition-colors hover:text-blue-400',
                    link.active && 'text-blue-400 font-extrabold',
                  )}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-pill mt-4 w-full text-center"
          >
            Become A Member
          </a>
        </div>
      )}
    </header>
  )
}

import { Mail, MapPin, Phone } from 'lucide-react'
import { address, email, footerLinks, phoneDisplay, phoneHref, socials } from '../data'

/* Dark deep navy footer: brand + blurb + electric blue circular social icons, an Explore
   link column, a contacts column, and a bottom bar crediting
   Component Dock. */
export function Footer() {
  return (
    <footer id="contact" aria-label="Footer" className="bg-ink text-slate-300 border-t border-slate-800">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-3 lg:px-8 lg:py-24">
        <div>
          <p className="font-display text-2xl font-extrabold uppercase text-white">
            Pulse <span className="text-primary">Crossfit</span> &amp; Fitness
          </p>
          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            High-energy athletic training, expert coaching, and personalized performance programs designed
            to help you surpass your fitness goals every day.
          </p>
          <ul className="mt-6 flex gap-2.5" aria-label="Social media">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-white transition-all hover:bg-blue-600 hover:scale-105"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[18px] w-[18px]"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Explore">
          <h2 className="mb-8 font-display text-xl font-bold text-white">Explore</h2>
          <ul className="space-y-3 text-sm">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="text-slate-400 transition-colors hover:text-blue-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-8 font-display text-xl font-bold text-white">Our Contacts</h2>
          <ul className="space-y-5 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <span className="text-slate-400">{address}</span>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <a href={phoneHref} className="text-slate-400 transition-colors hover:text-blue-400">
                {phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
              <a href={'mailto:' + email} className="text-slate-400 transition-colors hover:text-blue-400">
                {email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-slate-950 py-6 border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-center text-sm md:flex-row lg:px-8 text-slate-500">
          <p>© 2026 Pulse Crossfit. All rights reserved.</p>
          <p>
            Made by{' '}
            <a
              href="https://github.com/Wucares11"
              className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
            >
              Expert John
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}


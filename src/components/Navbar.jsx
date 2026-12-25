import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/logo-web.png'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-cream border-b-2 border-cream-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Care Plan Support Services" className="h-14 w-auto" />
          </NavLink>

          <nav className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative pb-1 text-base font-medium transition-colors ${
                    isActive
                      ? 'text-brand-teal after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-brand-orange'
                      : 'text-stone-600 hover:text-brand-teal'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className="rounded-lg bg-brand-teal px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
            >
              Make a Referral
            </NavLink>
          </nav>

          <button
            className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-stone-700"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-cream-dark bg-cream px-4 pb-4">
          <nav className="flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-base font-semibold ${
                    isActive ? 'bg-cream-dark text-brand-teal' : 'text-stone-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-lg bg-brand-teal px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              Make a Referral
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}

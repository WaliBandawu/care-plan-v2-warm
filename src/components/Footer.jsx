import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo-web.png'

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <footer className="bg-cream-dark text-stone-700">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <img src={logo} alt="Care Plan Support Services" className="h-14 w-auto mb-4" />
            <p className="text-sm leading-relaxed text-stone-600 font-serif italic">
              Registered NDIS provider delivering person-centred disability support
              built on empathy, care &amp; trust.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-teal mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-orange">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-orange">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-teal mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-stone-600">
              <li>Supported Independent Living</li>
              <li>Community Participation</li>
              <li>Personal Care &amp; Daily Tasks</li>
              <li>Nursing &amp; Clinical Care</li>
              <li>Transport Assistance</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-brand-teal mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-stone-600">
              <li className="flex gap-2"><span>📍</span><span>[Street Address], [Suburb], [State] [Postcode]</span></li>
              <li className="flex gap-2"><span>📞</span><span>[Phone Number]</span></li>
              <li className="flex gap-2"><span>✉️</span><span>[Email Address]</span></li>
              <li className="flex gap-2"><span>🆔</span><span>NDIS Registration No. [XXXXXXXXX]</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-stone-300 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-500">
          <p>© {year} Care Plan Support Services. All rights reserved.</p>
          <p className="font-serif italic">Empathy, Care &amp; Trust</p>
        </div>
      </div>
    </footer>
  )
}

import { useMemo } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo-lockup.png";
import { services } from "../data/services";

export default function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);

  return (
    <footer className="bg-brand-teal text-cream-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <img src={logo} alt="Care Plan Support Services" className="h-14 w-auto mb-4 rounded-xl bg-white/95 px-3 py-2" />
            <p className="text-sm leading-relaxed text-cream-dark/80 font-serif italic">
              Registered NDIS provider delivering person-centred disability support
              built on empathy, care & trust.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-brand-orange">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange">About Us</Link></li>
              <li><Link to="/services" className="hover:text-brand-orange">Our Services</Link></li>
              <li><Link to="/current-capacity" className="hover:text-brand-orange">Current Capacity</Link></li>
              <li><Link to="/sil-accommodation" className="hover:text-brand-orange">SIL Accommodation</Link></li>
              <li><Link to="/faq" className="hover:text-brand-orange">FAQ</Link></li>
              <li><Link to="/participant-referral" className="hover:text-brand-orange">Participant Referral</Link></li>
              <li><Link to="/contact" className="hover:text-brand-orange">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-cream-dark/80">
              {services.slice(0, 7).map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="hover:text-brand-orange">{s.name}</Link>
                </li>
              ))}
              <li><Link to="/services" className="font-bold text-white hover:text-brand-orange">View All Services →</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-sm text-cream-dark/80">
              <li className="flex gap-2"><i className="fa-solid fa-location-dot mt-1 text-brand-orange" /><span>19 Boilersmith St, Donnybrook, VIC 3064</span></li>
              <li className="flex gap-2"><i className="fa-solid fa-phone mt-1 text-brand-orange" /><span>0470 343 753</span></li>
              <li className="flex gap-2"><i className="fa-solid fa-envelope mt-1 text-brand-orange" /><span>info@careplansupport.com.au</span></li>
              <li className="flex gap-2"><i className="fa-solid fa-id-card mt-1 text-brand-orange" /><span>NDIS Registration No. [XXXXXXXXX]</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-cream-dark/70">
          <p>© {year} Care Plan Support Services. All rights reserved.</p>
          <p className="font-serif italic text-white">Empathy, Care & Trust</p>
        </div>
      </div>
    </footer>
  );
}

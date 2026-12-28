import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo-lockup.png";
import { services } from "../data/services";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
];

const trailingLinks = [
  { to: "/current-capacity", label: "Current Capacity" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const closeTimer = useRef(null);
  const dropdownRef = useRef(null);
  const location = useLocation();

  // Close the mobile panel and any open dropdown whenever the route changes.
  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Close the desktop dropdown on an outside click (keeps it closeable without a mouse).
  useEffect(() => {
    function onClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  function openNow() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  }

  // A short grace period before closing means moving the mouse diagonally
  // from the trigger down into the panel never drops the hover state.
  function closeSoon() {
    closeTimer.current = setTimeout(() => setServicesOpen(false), 220);
  }

  const isServicesActive = location.pathname === "/services" || location.pathname.startsWith("/services/");

  return (
    <header className="sticky top-0 z-50 bg-cream/95 backdrop-blur border-b-2 border-cream-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-24 items-center justify-between gap-6">
          <NavLink to="/" className="flex items-center gap-2 shrink-0">
            <img src={logo} alt="Care Plan Support Services — Empathy, Care & Trust" className="h-16 w-auto" />
          </NavLink>

          <nav className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  `text-base font-bold transition-colors ${
                    isActive ? "text-brand-teal" : "text-stone-600 hover:text-brand-teal"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div
              ref={dropdownRef}
              className="nav-dropdown-wrap"
              onMouseEnter={openNow}
              onMouseLeave={closeSoon}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                aria-expanded={servicesOpen}
                className={`flex items-center gap-1.5 text-base font-bold transition-colors ${
                  isServicesActive || servicesOpen ? "text-brand-teal" : "text-stone-600 hover:text-brand-teal"
                }`}
              >
                Our Services
                <i className={`fa-solid fa-chevron-down text-xs transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
              </button>

              {servicesOpen && (
                <div
                  className="nav-dropdown-panel w-[560px] max-w-[90vw]"
                  onMouseEnter={openNow}
                  onMouseLeave={closeSoon}
                >
                  <div className="rounded-3xl bg-white shadow-warm border border-cream-dark p-3 grid grid-cols-2 gap-1">
                    {services.map((s) => (
                      <NavLink
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold text-stone-700 hover:bg-cream hover:text-brand-teal transition-colors"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue text-sm">
                          <i className={s.icon} />
                        </span>
                        {s.name}
                      </NavLink>
                    ))}
                    <NavLink
                      to="/services"
                      className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-2xl border-t border-cream-dark pt-3 text-sm font-bold text-brand-teal hover:text-brand-orange"
                    >
                      View All Services <i className="fa-solid fa-arrow-right text-xs" />
                    </NavLink>
                  </div>
                </div>
              )}
            </div>

            {trailingLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-base font-bold transition-colors ${
                    isActive ? "text-brand-teal" : "text-stone-600 hover:text-brand-teal"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/participant-referral"
              className="rounded-full bg-brand-pink px-6 py-3 text-sm font-bold text-white shadow-warm transition hover:brightness-110"
            >
              Participant Referral
            </NavLink>
          </nav>

          <button
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-stone-700"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${mobileOpen ? "fa-xmark" : "fa-bars"} text-2xl`} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-cream-dark bg-cream px-4 pb-4 max-h-[75vh] overflow-y-auto">
          <nav className="flex flex-col gap-1 pt-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-base font-semibold ${
                    isActive ? "bg-cream-dark text-brand-teal" : "text-stone-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={() => setMobileServicesOpen((v) => !v)}
              className="flex items-center justify-between rounded-md px-3 py-2.5 text-base font-semibold text-stone-700"
            >
              Our Services
              <i className={`fa-solid fa-chevron-down text-xs transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
            </button>
            {mobileServicesOpen && (
              <div className="ml-2 flex flex-col gap-0.5 border-l-2 border-cream-dark pl-3 mb-1">
                {services.map((s) => (
                  <NavLink
                    key={s.slug}
                    to={`/services/${s.slug}`}
                    className="rounded-md px-3 py-2 text-sm font-medium text-stone-600 hover:text-brand-teal"
                  >
                    {s.name}
                  </NavLink>
                ))}
                <NavLink to="/services" className="rounded-md px-3 py-2 text-sm font-bold text-brand-teal">
                  View All Services →
                </NavLink>
              </div>
            )}

            {trailingLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-base font-semibold ${
                    isActive ? "bg-cream-dark text-brand-teal" : "text-stone-700"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <NavLink
              to="/participant-referral"
              className="mt-2 rounded-full bg-brand-pink px-4 py-2.5 text-center text-sm font-bold text-white"
            >
              Participant Referral
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  );
}

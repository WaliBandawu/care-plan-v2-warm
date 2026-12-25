import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: '🏠',
    title: 'Supported Independent Living',
    description: 'Day-to-day support in shared or individual living arrangements, helping participants build independence at home.',
    iconBgClass: 'bg-brand-blue/10',
  },
  {
    icon: '🤝',
    title: 'Community Participation',
    description: 'Support to get out, connect with others, and take part in social, recreational and community activities.',
    iconBgClass: 'bg-brand-orange/10',
  },
  {
    icon: '🧑‍🦽',
    title: 'Personal Care & Daily Tasks',
    description: 'Respectful, dignified assistance with personal hygiene, dressing, meals and everyday household tasks.',
    iconBgClass: 'bg-brand-green/10',
  },
  {
    icon: '💉',
    title: 'Nursing & Clinical Care',
    description: 'Qualified clinical support including medication management, wound care and complex health needs.',
    iconBgClass: 'bg-brand-pink/10',
  },
]

const values = [
  { title: 'Empathy', icon: '💛', desc: 'We listen first, and tailor support around each person\u2019s goals and preferences.' },
  { title: 'Care', icon: '🤲', desc: 'Every interaction is delivered with genuine warmth, patience and respect.' },
  { title: 'Trust', icon: '🌿', desc: 'We build long-term relationships founded on reliability and transparency.' },
]

export default function Home() {
  return (
    <div>
      {/* Hero - split layout */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-teal shadow-sm">
              🌼 Registered NDIS Provider
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-stone-800">
              Disability Support Built on Empathy, Care &amp; Trust
            </h1>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed">
              Care Plan Support Services walks alongside NDIS participants, helping them
              live more independent, connected lives &mdash; one person at a time.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="rounded-lg bg-brand-orange px-7 py-3.5 text-sm font-bold text-white shadow-md transition hover:brightness-95"
              >
                Make a Referral
              </Link>
              <Link
                to="/services"
                className="rounded-lg border-2 border-brand-teal px-7 py-3.5 text-sm font-bold text-brand-teal transition hover:bg-white"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="h-72 w-72 md:h-96 md:w-96 rounded-full bg-brand-blue/10 flex items-center justify-center text-[8rem]">
              🧑‍🤝‍🧑
            </div>
            <div className="absolute top-2 right-4 h-20 w-20 rounded-full bg-brand-orange/20 flex items-center justify-center text-3xl">💛</div>
            <div className="absolute bottom-6 left-0 h-24 w-24 rounded-full bg-brand-green/20 flex items-center justify-center text-3xl">🌿</div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white border-y-2 border-cream-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          {values.map((v) => (
            <div key={v.title}>
              <div className="text-4xl mb-3">{v.icon}</div>
              <h3 className="font-serif text-xl font-bold text-brand-teal mb-1">{v.title}</h3>
              <p className="text-sm text-stone-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-orange mb-3">About Us</p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800 mb-5">
          Person-Centred Support, Every Step of the Way
        </h2>
        <p className="text-stone-600 leading-relaxed mb-4 max-w-2xl mx-auto">
          We're a registered NDIS provider dedicated to supporting people with disability to
          achieve their goals, build independence and stay connected to their community.
        </p>
        <Link to="/about" className="font-bold text-brand-teal hover:underline">
          Learn more about us &rarr;
        </Link>
      </section>

      {/* Services */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange mb-3">What We Offer</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Our Support Services</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.title} {...s} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-block rounded-lg bg-brand-teal px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:brightness-110"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Ready to Start Your NDIS Journey With Us?
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-8">
            Get in touch today to discuss how we can support you or your loved one.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-brand-orange px-8 py-4 text-sm font-bold text-white shadow-md transition hover:brightness-95"
          >
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  )
}

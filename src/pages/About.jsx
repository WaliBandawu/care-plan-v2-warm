import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const pillars = [
  { title: 'Our Mission', icon: '🎯', desc: 'To empower people with disability to live independently, pursue their goals, and participate fully in their communities.' },
  { title: 'Our Vision', icon: '🌟', desc: 'A community where every person with disability has equal opportunity, dignity, and choice in how they live their life.' },
  { title: 'Our Promise', icon: '🤝', desc: 'Reliable, high-quality, person-centred support delivered with empathy, care and trust \u2014 every single time.' },
]

const whyUs = [
  'Registered NDIS provider with experienced, qualified support workers',
  'Flexible, person-centred support plans tailored to individual goals',
  'Culturally aware and inclusive service for all backgrounds and abilities',
  '24/7 support availability for participants who need it',
  'Transparent communication with participants, families and coordinators',
  'Ongoing staff training in disability support best practice',
]

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        title="Getting to Know Care Plan Support Services"
        subtitle="A registered NDIS provider committed to empathy, care and trust in everything we do."
      />

      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">Who We Are</h2>
        <p className="text-stone-600 leading-relaxed text-lg">
          Care Plan Support Services is a registered NDIS provider supporting participants
          across the community with a wide range of disability supports. We believe everyone
          deserves the opportunity to live with independence, dignity and connection &mdash; and our
          team works closely with participants, families and support coordinators to make that
          happen, one person-centred plan at a time.
        </p>
      </section>

      <section className="bg-white border-y-2 border-cream-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-2xl bg-cream p-8 text-center">
              <div className="text-4xl mb-4">{p.icon}</div>
              <h3 className="font-serif text-xl font-bold text-brand-teal mb-3">{p.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-brand-orange mb-3">Why Choose Us</p>
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">Support You Can Rely On</h2>
          <ul className="space-y-4">
            {whyUs.map((item) => (
              <li key={item} className="flex gap-3 items-start">
                <span className="mt-1 text-brand-green">✔</span>
                <span className="text-stone-600">{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-brand-teal p-10 text-white">
          <p className="font-serif text-2xl italic leading-relaxed">
            "Empathy, Care &amp; Trust aren't just words on our logo &mdash; they're the standard
            we hold ourselves to with every participant, every day."
          </p>
          <p className="mt-6 font-semibold text-teal-100">&mdash; The Care Plan Support Services Team</p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">Want to Know More?</h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-8">
            Reach out to our friendly team to discuss how we can support your NDIS journey.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-brand-orange px-8 py-4 text-sm font-bold text-white shadow-md transition hover:brightness-95"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </div>
  )
}

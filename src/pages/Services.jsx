import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'

const services = [
  {
    icon: '🏠',
    title: 'Supported Independent Living (SIL)',
    description: 'Day-to-day support in shared or individual living arrangements, helping participants build skills and confidence to live as independently as possible.',
    iconBgClass: 'bg-brand-blue/10',
  },
  {
    icon: '🤝',
    title: 'Community Participation',
    description: 'Support to get out and about \u2014 social outings, recreational activities, classes and events that build connection and confidence.',
    iconBgClass: 'bg-brand-orange/10',
  },
  {
    icon: '🧑‍🦽',
    title: 'Personal Care & Daily Living',
    description: 'Respectful, dignified help with personal hygiene, dressing, grooming, meal preparation and other everyday activities.',
    iconBgClass: 'bg-brand-green/10',
  },
  {
    icon: '💉',
    title: 'Nursing & Clinical Care',
    description: 'Qualified clinical support including medication management, wound care, continence care and complex health needs.',
    iconBgClass: 'bg-brand-pink/10',
  },
  {
    icon: '🚐',
    title: 'Transport Assistance',
    description: 'Safe, reliable transport to medical appointments, activities, work, study and community outings.',
    iconBgClass: 'bg-brand-teal/10',
  },
  {
    icon: '🧺',
    title: 'Household Tasks',
    description: 'Help with cleaning, laundry, gardening and general home maintenance to keep a safe, comfortable living space.',
    iconBgClass: 'bg-brand-blue/10',
  },
  {
    icon: '🧠',
    title: 'Support Coordination',
    description: 'Guidance navigating your NDIS plan, connecting with the right services, and getting the most out of your funding.',
    iconBgClass: 'bg-brand-orange/10',
  },
  {
    icon: '👨‍👩‍👧',
    title: 'Respite & Short-Term Accommodation',
    description: 'Short-term stays that give participants a change of scenery and give families and carers a well-earned break.',
    iconBgClass: 'bg-brand-green/10',
  },
  {
    icon: '🎯',
    title: 'Capacity Building & Skill Development',
    description: 'One-on-one support to build independence, life skills, and confidence in pursuit of personal goals.',
    iconBgClass: 'bg-brand-pink/10',
  },
]

const steps = [
  { num: '1', title: 'Get in Touch', desc: 'Contact us or ask your support coordinator to make a referral on your behalf.' },
  { num: '2', title: 'Free Consultation', desc: 'We\u2019ll chat about your goals, needs and NDIS plan to see how we can help.' },
  { num: '3', title: 'Tailored Support Plan', desc: 'We build a flexible plan around what matters most to you.' },
  { num: '4', title: 'Start Your Support', desc: 'Our team begins delivering support, with regular check-ins along the way.' },
]

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        title="NDIS Support Services"
        subtitle="Flexible, high-quality supports tailored to each participant's NDIS plan and personal goals."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </section>

      <section className="bg-white border-y-2 border-cream-dark py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-sm font-bold uppercase tracking-widest text-brand-orange mb-3">How It Works</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Getting Started Is Easy</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-teal font-serif text-xl font-bold text-white">
                  {s.num}
                </div>
                <h3 className="font-bold text-stone-800 mb-2">{s.title}</h3>
                <p className="text-sm text-stone-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800 mb-4">
            Not Sure Which Support Is Right for You?
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-8">
            Our team is happy to talk through your NDIS plan and recommend the best fit.
          </p>
          <Link
            to="/contact"
            className="inline-block rounded-lg bg-brand-orange px-8 py-4 text-sm font-bold text-white shadow-md transition hover:brightness-95"
          >
            Talk To Our Team
          </Link>
        </div>
      </section>
    </div>
  )
}

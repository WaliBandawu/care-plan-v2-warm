import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ourStoryImage from "../assets/our-story.jpg";

const pillars = [
  { title: "Our Mission", icon: "fa-solid fa-bullseye", desc: "To empower people with disability to live independently, pursue their goals, and participate fully in their communities." },
  { title: "Our Vision", icon: "fa-solid fa-star", desc: "A community where every person with disability has equal opportunity, dignity, and choice in how they live their life." },
  { title: "Our Promise", icon: "fa-solid fa-handshake", desc: "Reliable, high-quality, person-centred support delivered with empathy, care and trust — every single time." },
];

const values = [
  { title: "Empathy", icon: "fa-solid fa-heart", desc: "We take the time to understand each participant's goals, preferences and circumstances before designing support around them." },
  { title: "Care", icon: "fa-solid fa-hands-holding-circle", desc: "Our support workers are trained, qualified and genuinely invested in helping participants live their best life." },
  { title: "Trust", icon: "fa-solid fa-shield-heart", desc: "Transparent communication and consistent, reliable support build long-term trust with participants and their families." },
];

const whyUs = [
  "Registered NDIS provider with experienced, qualified support workers",
  "Flexible, person-centred support plans tailored to individual goals",
  "Culturally aware and inclusive service for all backgrounds and abilities",
  "24/7 support availability for participants who need it",
  "Transparent communication with participants, families and coordinators",
  "Ongoing staff training in disability support best practice",
];

export default function About() {
  return (
    <div>
      <PageHero
        eyebrow="About Us"
        icon="fa-solid fa-leaf"
        title="Getting to Know Care Plan Support Services"
        subtitle="A registered NDIS provider committed to empathy, care and trust in everything we do."
      />

      <section id="story" className="scroll-mt-24 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="text-center md:text-left">
          <span className="mb-3 inline-block rounded-full bg-brand-blue/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-blue">
            Our Story
          </span>
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">Who We Are</h2>
          <p className="text-stone-600 leading-relaxed text-lg">
            Care Plan Support Services is a registered NDIS provider supporting participants
            across the community with a wide range of disability supports. We believe everyone
            deserves the opportunity to live with independence, dignity and connection — and our
            team works closely with participants, families and support coordinators to make that
            happen, one person-centred plan at a time.
          </p>
        </div>
        <div className="flex justify-center">
          <div className="h-80 w-full max-w-sm overflow-hidden shadow-warm organic-media-photo">
            <img
              src={ourStoryImage}
              alt="Two friends sharing a relaxed conversation outdoors, one using a wheelchair"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white border-y-2 border-cream-dark py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="rounded-3xl bg-cream p-8 text-center shadow-warm">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-teal text-white text-2xl">
                <i className={p.icon} />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-teal mb-3">{p.title}</h3>
              <p className="text-sm text-stone-600 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="mb-3 inline-block rounded-full bg-brand-pink/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-pink">
              Our Values
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-800">Empathy, Care & Trust</h2>
            <p className="mt-4 text-stone-600">These three words guide every interaction our team has with participants, families and each other.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="rounded-3xl bg-white p-8 text-center shadow-warm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-orange/15 text-brand-orange text-2xl">
                  <i className={v.icon} />
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-2">{v.title}</h3>
                <p className="text-sm text-stone-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-white overflow-hidden">
        <div className="blob h-72 w-72 bg-brand-green/10 -top-20 -left-20" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="mb-3 inline-block rounded-full bg-brand-green/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-green">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl font-bold text-stone-800 mb-6">Support You Can Rely On</h2>
            <ul className="space-y-4">
              {whyUs.map((item) => (
                <li key={item} className="flex gap-3 items-start">
                  <i className="fa-solid fa-circle-check mt-1 text-brand-green" />
                  <span className="text-stone-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-brand-teal p-10 text-white shadow-warm">
            <i className="fa-solid fa-quote-left text-3xl text-white/30 mb-4 block" />
            <p className="font-serif text-2xl italic leading-relaxed">
              Empathy, Care & Trust aren't just words on our logo — they're the standard
              we hold ourselves to with every participant, every day.
            </p>
            <p className="mt-6 font-semibold text-teal-100">— The Care Plan Support Services Team</p>
          </div>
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
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-8 py-4 text-sm font-bold text-white shadow-warm transition hover:brightness-95"
          >
            Get In Touch <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import ServiceCard from "../components/ServiceCard";
import WaveDivider from "../components/WaveDivider";
import { services } from "../data/services";
import heroImage from "../assets/hero-community.jpg";
import aboutPreviewImage from "../assets/about-preview.jpg";

const trust = [
  { icon: "fa-solid fa-seedling", label: "NDIS Registered Provider" },
  { icon: "fa-solid fa-shield-heart", label: "Quality & Safeguards Certified" },
  { icon: "fa-solid fa-hand-holding-heart", label: "Qualified Support Workers" },
  { icon: "fa-solid fa-mug-hot", label: "Flexible 24/7 Scheduling" },
];

const steps = [
  { num: "1", title: "Get in touch", desc: "Call, email, or submit a referral form — we respond within one business day." },
  { num: "2", title: "Initial consultation", desc: "We discuss your goals, NDIS plan and support needs in detail." },
  { num: "3", title: "Support plan built", desc: "We design a tailored support plan matched to your funding and goals." },
  { num: "4", title: "Support begins", desc: "Your support team is introduced and services start on an agreed date." },
];

const testimonials = [
  { quote: "The team has been flexible and genuinely caring. My son's confidence has grown so much since joining the community program.", name: "Jordan P.", role: "Parent of a participant" },
  { quote: "Finding SIL accommodation felt overwhelming until we spoke to this team. They made the whole process clear and stress-free.", name: "Mia T.", role: "Support Coordinator" },
  { quote: "My support worker genuinely listens to what I want. I feel more independent than I have in years.", name: "Sam R.", role: "NDIS Participant" },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-cream pt-10">
        <div className="blob h-[420px] w-[420px] bg-brand-orange/15 -top-36 -right-28" />
        <div className="blob h-72 w-72 bg-brand-green/15 bottom-10 -left-24" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 items-center pb-16">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-brand-teal shadow-warm">
              <i className="fa-solid fa-heart text-brand-pink" /> Registered NDIS Provider
            </span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-stone-800">
              Person-centred support, <span className="text-brand-orange">built around your life</span>
            </h1>
            <p className="mt-6 text-lg text-stone-600 leading-relaxed max-w-xl">
              Care Plan Support Services provides personalised disability support that empowers
              individuals to live independently, achieve their goals and participate meaningfully
              in their communities. Our approach is built on dignity, respect, compassion and
              support tailored to each person's individual needs.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/participant-referral"
                className="rounded-full bg-brand-pink px-7 py-3.5 text-sm font-bold text-white shadow-warm transition hover:brightness-110"
              >
                Make a Referral
              </Link>
              <Link
                to="/services"
                className="rounded-full border-2 border-brand-teal/30 px-7 py-3.5 text-sm font-bold text-brand-teal transition hover:bg-white"
              >
                Explore Our Services <i className="fa-solid fa-arrow-right ml-1" />
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-8">
              <div><p className="font-serif text-2xl font-bold text-brand-teal">10+</p><p className="text-xs text-stone-500">Years supporting participants</p></div>
              <div><p className="font-serif text-2xl font-bold text-brand-teal">250+</p><p className="text-xs text-stone-500">Participants currently supported</p></div>
              <div><p className="font-serif text-2xl font-bold text-brand-teal">24/7</p><p className="text-xs text-stone-500">On-call support available</p></div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="relative flex h-80 w-full max-w-md sm:h-96 md:h-[26rem] items-center justify-center shadow-warm organic-media-photo overflow-hidden">
              <img
                src={heroImage}
                alt="A group of participants laughing together outdoors"
                className="h-full w-full object-cover object-[center_30%]"
              />
              <div className="absolute -top-4 -right-4 flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-brand-teal shadow-warm">
                <span className="h-2 w-2 rounded-full bg-brand-green" /> Vacancies open now
              </div>
            </div>
          </div>
        </div>
        <WaveDivider />
      </section>

      {/* Trust strip */}
      <section className="bg-white py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {trust.map((t) => (
            <div key={t.label} className="flex items-center justify-center gap-2 text-center text-sm font-bold text-stone-700">
              <i className={`${t.icon} text-brand-orange`} /> {t.label}
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="mb-3 inline-block rounded-full bg-brand-orange/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-orange">
              Our Services
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Support designed around your goals</h2>
            <p className="mt-4 text-stone-600">
              From accommodation to daily living, we offer a full range of NDIS-funded supports
              delivered by a qualified, caring team.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <ServiceCard key={s.slug} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Story / about preview */}
      <section className="relative bg-brand-teal">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center order-2 md:order-1">
            <div className="h-72 w-72 overflow-hidden rounded-full bg-white/15 organic-media-alt">
              <img
                src={aboutPreviewImage}
                alt="A support worker assisting a participant at home with a coffee and laptop"
                className="h-full w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="mb-3 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-teal">
              About Us
            </span>
            <h2 className="font-serif text-3xl font-bold text-white mb-5">Care that puts the person first</h2>
            <p className="text-teal-50 leading-relaxed mb-6">
              Care Plan Support Services was founded to make high-quality, flexible disability
              support accessible to every participant, no matter their goals or circumstances. Our
              team works alongside participants, families and support coordinators to design
              supports that actually fit real life.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white px-6 py-3 text-sm font-bold text-white transition hover:bg-white/15"
            >
              More About Us <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* Current capacity */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 rounded-3xl bg-white shadow-warm p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="font-serif text-2xl font-bold text-stone-800 mb-3">Current Capacity & Vacancies</h3>
            <p className="text-stone-600 mb-6">
              We update our Supported Independent Living and respite vacancies regularly so
              support coordinators and families can find a place quickly.
            </p>
            <Link
              to="/current-capacity"
              className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-6 py-3 text-sm font-bold text-white shadow-warm hover:brightness-110"
            >
              Check Availability <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-2xl bg-cream text-center py-5"><p className="font-serif text-2xl font-bold text-brand-blue">3</p><p className="text-xs text-stone-500">SIL vacancies</p></div>
            <div className="rounded-2xl bg-cream text-center py-5"><p className="font-serif text-2xl font-bold text-brand-green">2</p><p className="text-xs text-stone-500">STA / Respite beds</p></div>
            <div className="rounded-2xl bg-cream text-center py-5"><p className="font-serif text-2xl font-bold text-brand-orange">5</p><p className="text-xs text-stone-500">MTA placements</p></div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20 border-y-2 border-cream-dark">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="mb-3 inline-block rounded-full bg-brand-green/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-green">
              How It Works
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">Getting started is simple</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-orange font-serif text-xl font-bold text-white shadow-warm">
                  {s.num}
                </div>
                <h3 className="font-bold text-stone-800 mb-2">{s.title}</h3>
                <p className="text-sm text-stone-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="mb-3 inline-block rounded-full bg-brand-pink/15 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-pink">
              Testimonials
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-stone-800">What participants & families say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-3xl bg-white p-7 shadow-warm">
                <i className="fa-solid fa-quote-left text-2xl text-brand-orange/30 mb-3 block" />
                <p className="text-sm text-stone-600 mb-5">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-teal font-serif font-bold text-white text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-stone-800">{t.name}</p>
                    <p className="text-xs text-stone-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Referral CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center rounded-3xl bg-brand-orange/10 p-12">
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">Ready to make a referral?</h2>
          <p className="text-stone-600 mb-8 max-w-xl mx-auto">
            Participants, families and support coordinators can submit a referral in minutes. Our
            intake team will respond within one business day.
          </p>
          <Link
            to="/participant-referral"
            className="inline-flex items-center gap-2 rounded-full bg-brand-pink px-8 py-4 text-sm font-bold text-white shadow-warm hover:brightness-110"
          >
            Start a Referral <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const properties = [
  { name: "Riverside House", loc: "Riverside District", status: "2 vacancies", tone: "open", feats: ["Wheelchair accessible", "Shared living", "24/7 overnight support", "Near public transport"] },
  { name: "Parkview Villas", loc: "Northside", status: "1 vacancy", tone: "limited", feats: ["Single occupancy", "Sensory-friendly design", "Part-time support", "Garden & outdoor space"] },
  { name: "Maple Court", loc: "Eastgate", status: "Waitlist only", tone: "full", feats: ["Shared living (3 bed)", "24/7 overnight support", "Accessible bathroom", "Close to shops & services"] },
  { name: "Hillcrest Residence", loc: "Westfield", status: "1 vacancy", tone: "open", feats: ["Single occupancy", "Wheelchair accessible", "24/7 overnight support", "Quiet residential street"] },
];

const toneStyles = {
  open: "bg-brand-green/90",
  limited: "bg-brand-orange/90",
  full: "bg-brand-pink/90",
};

export default function SilAccommodation() {
  return (
    <div>
      <PageHero
        eyebrow="SIL Accommodation"
        icon="fa-solid fa-house-chimney-heart"
        title="SIL Accommodation"
        subtitle="Browse our current Supported Independent Living properties and vacancies."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {properties.map((p) => (
            <div key={p.name} className="rounded-3xl bg-white shadow-warm overflow-hidden">
              <div
                className="relative aspect-[16/9] flex items-end p-4"
                style={{ background: "linear-gradient(135deg, var(--color-brand-blue), var(--color-brand-teal))" }}
              >
                <span className={`rounded-full px-3 py-1 text-xs font-bold text-white ${toneStyles[p.tone]}`}>
                  {p.status}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-bold text-stone-800 mb-1">{p.name}</h3>
                <p className="text-sm text-stone-500 mb-4 flex items-center gap-2">
                  <i className="fa-solid fa-location-dot text-brand-orange" /> {p.loc}
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {p.feats.map((f) => (
                    <span key={f} className="rounded-full bg-cream px-3 py-1 text-xs font-semibold text-stone-600">{f}</span>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-3 text-sm font-bold text-white hover:brightness-110"
                >
                  Enquire <i className="fa-solid fa-arrow-right" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-14 text-center rounded-3xl bg-brand-orange/10 p-12">
          <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">Looking for something specific?</h2>
          <p className="text-stone-600 mb-8">
            Tell us your location, accessibility needs and support preferences, and we'll match
            you to the right property.
          </p>
          <Link
            to="/participant-referral"
            className="inline-flex items-center gap-2 rounded-full bg-brand-pink px-7 py-3.5 text-sm font-bold text-white shadow-warm hover:brightness-110"
          >
            Make a Referral <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </div>
  );
}

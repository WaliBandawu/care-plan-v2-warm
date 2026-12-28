import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ServiceCard from "../components/ServiceCard";
import { services } from "../data/services";

export default function Services() {
  return (
    <div>
      <PageHero
        eyebrow="Our Services"
        icon="fa-solid fa-hands-holding-circle"
        title="NDIS Support Services"
        subtitle="Flexible, high-quality supports tailored to each participant's NDIS plan and personal goals."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.slug} {...s} />
          ))}
        </div>
      </section>

      <section className="bg-white border-y-2 border-cream-dark py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center rounded-3xl bg-brand-orange/10 p-12">
          <h2 className="font-serif text-3xl font-bold text-stone-800 mb-4">
            Not Sure Which Support Is Right for You?
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto mb-8">
            Our team is happy to talk through your NDIS plan and recommend the best fit.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-8 py-4 text-sm font-bold text-white shadow-warm transition hover:brightness-110"
            >
              Talk To Our Team <i className="fa-solid fa-arrow-right" />
            </Link>
            <Link
              to="/participant-referral"
              className="inline-flex items-center gap-2 rounded-full bg-brand-pink px-8 py-4 text-sm font-bold text-white shadow-warm transition hover:brightness-110"
            >
              Make a Referral <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

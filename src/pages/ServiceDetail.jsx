import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import NotFound from "./NotFound";
import { services, findService, toneClasses } from "../data/services";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = findService(slug);

  if (!service) return <NotFound />;

  const tones = toneClasses[service.tone] ?? toneClasses.blue;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 6);

  return (
    <div>
      <PageHero eyebrow="Our Services" icon={service.icon} title={service.name} subtitle={service.tagline} />

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          {service.image && (
            <img
              src={service.image}
              alt={service.imageAlt ?? ""}
              className="w-full max-h-96 rounded-3xl object-cover shadow-warm"
            />
          )}
          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-teal mb-3">Who this service is for</h2>
            <p className="text-stone-600 leading-relaxed">{service.who}</p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-teal mb-3">What's included</h2>
            <ul className="space-y-3">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3 items-start text-stone-600">
                  <i className={`fa-solid fa-circle-check mt-1 ${tones.text}`} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-teal mb-3">NDIS funding</h2>
            <p className="text-stone-600 leading-relaxed">{service.elig}</p>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-brand-teal mb-3">Getting started</h2>
            <p className="text-stone-600 leading-relaxed mb-6">
              Reach out to our intake team or submit a participant referral. We'll discuss your
              goals and NDIS plan, then design a support arrangement tailored to you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/participant-referral"
                className="inline-flex items-center gap-2 rounded-full bg-brand-pink px-7 py-3.5 text-sm font-bold text-white shadow-warm hover:brightness-110"
              >
                Make a Referral <i className="fa-solid fa-arrow-right" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border-2 border-brand-teal/30 px-7 py-3.5 text-sm font-bold text-brand-teal hover:bg-cream"
              >
                Ask a Question
              </Link>
            </div>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-28 rounded-3xl bg-white shadow-warm border border-cream-dark p-6">
            <h4 className="font-serif font-bold text-stone-800 mb-4">Other services</h4>
            <div className="space-y-1 mb-5">
              {others.map((o) => (
                <Link
                  key={o.slug}
                  to={`/services/${o.slug}`}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-stone-700 hover:bg-cream hover:text-brand-teal border-b border-cream-dark last:border-0"
                >
                  <span className="flex items-center gap-2">
                    <i className={`${o.icon} text-xs ${toneClasses[o.tone]?.text ?? "text-brand-blue"}`} />
                    {o.name}
                  </span>
                  <i className="fa-solid fa-chevron-right text-xs text-stone-400" />
                </Link>
              ))}
            </div>
            <Link
              to="/services"
              className="flex items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-3 text-sm font-bold text-white hover:brightness-110"
            >
              View All Services
            </Link>
          </div>
        </aside>
      </section>
    </div>
  );
}

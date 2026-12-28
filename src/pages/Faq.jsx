import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import FaqItem from "../components/FaqItem";

const faqs = [
  { q: "Do you accept NDIS plan-managed and self-managed participants?", a: "Yes — we work with plan-managed, self-managed and agency-managed participants, and can advise on the best option for your funding." },
  { q: "How quickly can support start?", a: "In most cases we can begin an initial consultation within a few business days, with support starting shortly after your plan is finalised." },
  { q: "Do you have current vacancies for Supported Independent Living?", a: "Check our Current Capacity page for up-to-date vacancy numbers, or contact us directly for the latest availability." },
  { q: "Can support coordinators submit referrals on behalf of a participant?", a: "Absolutely. Use our Participant Referral form, or contact our intake team directly — we're happy to work with coordinators, families and participants." },
  { q: "What areas do you service?", a: "We support participants across our local region. Contact us with your location and we'll confirm whether we can help." },
  { q: "Do you provide 24/7 support?", a: "Yes, for participants with SIL or similar funding, we can arrange round-the-clock support based on your plan and needs." },
  { q: "How are support workers selected?", a: "All our support workers are police-checked, NDIS Worker Screening cleared, and trained in positive behaviour support and manual handling." },
  { q: "Can I change or cancel a service once it starts?", a: "Yes — your support plan is reviewed regularly and can be adjusted as your goals or circumstances change." },
];

export default function Faq() {
  return (
    <div>
      <PageHero
        eyebrow="FAQ"
        icon="fa-solid fa-circle-question"
        title="Frequently Asked Questions"
        subtitle="Answers to common questions from participants, families and support coordinators."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-4">
          {faqs.map((f) => (
            <FaqItem key={f.q} question={f.q} answer={f.a} />
          ))}
        </div>

        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 mt-14 text-center rounded-3xl bg-white shadow-warm p-12">
          <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">Still have questions?</h2>
          <p className="text-stone-600 mb-8">Our team is happy to talk through anything not covered here.</p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-7 py-3.5 text-sm font-bold text-white shadow-warm hover:brightness-110"
          >
            Contact Us <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </div>
  );
}

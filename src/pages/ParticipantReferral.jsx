import { useState } from "react";
import PageHero from "../components/PageHero";
import { services } from "../data/services";

export default function ParticipantReferral() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Participant Referral"
        icon="fa-solid fa-file-pen"
        title="Participant Referral"
        subtitle="Participants, families and support coordinators can submit a referral below. Our intake team responds within one business day."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-3xl bg-white shadow-warm p-12 text-center">
              <i className="fa-solid fa-circle-check text-5xl text-brand-green mb-4" />
              <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">Referral received!</h2>
              <p className="text-stone-600">Thank you — our intake team will be in touch within one business day.</p>
            </div>
          ) : (
            <form className="rounded-3xl bg-white shadow-warm p-6 sm:p-10 space-y-8" onSubmit={handleSubmit}>
              <fieldset className="rounded-2xl border-2 border-cream-dark p-6">
                <legend className="px-3 font-serif font-bold text-brand-teal">Participant Details</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Full name</label>
                    <input type="text" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Date of birth</label>
                    <input type="date" className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">NDIS number</label>
                    <input type="text" placeholder="43XXXXXXXX" className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Plan management type</label>
                    <select className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none">
                      <option>Plan-managed</option>
                      <option>Self-managed</option>
                      <option>Agency-managed (NDIA)</option>
                    </select>
                  </div>
                </div>
              </fieldset>

              <fieldset className="rounded-2xl border-2 border-cream-dark p-6">
                <legend className="px-3 font-serif font-bold text-brand-teal">Referrer Details</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Your name</label>
                    <input type="text" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Relationship to participant</label>
                    <select className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none">
                      <option>Self (participant)</option>
                      <option>Family member / carer</option>
                      <option>Support coordinator</option>
                      <option>Other professional</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Email</label>
                    <input type="email" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5">Phone</label>
                    <input type="tel" className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                  </div>
                </div>
              </fieldset>

              <fieldset className="rounded-2xl border-2 border-cream-dark p-6">
                <legend className="px-3 font-serif font-bold text-brand-teal">Services Requested</legend>
                <div className="mb-5">
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Which service(s) are you enquiring about?</label>
                  <select multiple size={6} className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none">
                    {services.map((s) => (
                      <option key={s.slug}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5">Additional details</label>
                  <textarea rows={4} placeholder="Tell us about the participant's goals and support needs..." className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" />
                </div>
              </fieldset>

              <button type="submit" className="w-full rounded-full bg-brand-pink px-6 py-4 text-sm font-bold text-white shadow-warm transition hover:brightness-110">
                Submit Referral
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

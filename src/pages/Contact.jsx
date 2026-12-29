import { useState } from "react";
import PageHero from "../components/PageHero";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        icon="fa-solid fa-comments"
        title="Get In Touch"
        subtitle="We'd love to hear from you. Reach out to discuss your NDIS support needs."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 rounded-3xl bg-white shadow-warm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">Contact Details</h2>
            <ul className="space-y-5">
              <li className="flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-blue/12 text-brand-blue text-lg"><i className="fa-solid fa-location-dot" /></span>
                <div><p className="font-semibold text-stone-800">Address</p><p className="text-sm text-stone-600">19 Boilersmith St, Donnybrook, VIC 3064</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-orange/12 text-brand-orange text-lg"><i className="fa-solid fa-phone" /></span>
                <div><p className="font-semibold text-stone-800">Phone</p><p className="text-sm text-stone-600">0470 343 753</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-green/12 text-brand-green text-lg"><i className="fa-solid fa-envelope" /></span>
                <div><p className="font-semibold text-stone-800">Email</p><p className="text-sm text-stone-600">info@careplansupport.com.au</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-pink/12 text-brand-pink text-lg"><i className="fa-solid fa-clock" /></span>
                <div><p className="font-semibold text-stone-800">Hours</p><p className="text-sm text-stone-600">Monday – Friday: [Hours]<br />24/7 on-call support available</p></div>
              </li>
              <li className="flex gap-4 items-start">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-teal/12 text-brand-teal text-lg"><i className="fa-solid fa-id-card" /></span>
                <div><p className="font-semibold text-stone-800">NDIS Registration</p><p className="text-sm text-stone-600">Registration No. [XXXXXXXXX]</p></div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">Send a Referral or Enquiry</h2>
            <p className="text-sm text-stone-600 mb-8">Fill out the form below and our team will get back to you shortly.</p>

            {submitted ? (
              <div className="rounded-2xl bg-brand-green/12 p-6 text-center">
                <p className="text-green-800 font-bold text-lg mb-1">Thank you!</p>
                <p className="text-sm text-stone-600">Your enquiry has been received. We'll be in touch soon.</p>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5" htmlFor="name">Full Name</label>
                    <input id="name" type="text" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" placeholder="Jane Smith" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-stone-700 mb-1.5" htmlFor="phone">Phone Number</label>
                    <input id="phone" type="tel" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" placeholder="04XX XXX XXX" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5" htmlFor="email">Email Address</label>
                  <input id="email" type="email" required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" placeholder="jane@example.com" />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5" htmlFor="role">I am a...</label>
                  <select id="role" className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none">
                    <option>NDIS Participant</option>
                    <option>Family Member / Carer</option>
                    <option>Support Coordinator</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-stone-700 mb-1.5" htmlFor="message">Message</label>
                  <textarea id="message" rows={5} required className="w-full rounded-xl border-2 border-cream-dark bg-cream px-4 py-2.5 text-sm focus:border-brand-teal focus:outline-none" placeholder="Tell us a little about the support you're looking for..." />
                </div>

                <button type="submit" className="w-full rounded-full bg-brand-pink px-6 py-3.5 text-sm font-bold text-white shadow-warm transition hover:brightness-110">
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-10">
          <div className="rounded-3xl bg-white shadow-warm aspect-[16/6] flex items-center justify-center text-stone-400 font-semibold">
            Map placeholder — embed your office location here
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";

const rows = [
  { name: "Supported Independent Living (SIL)", status: "3 vacancies", tone: "open", note: "2 shared rooms, 1 single room available across our properties." },
  { name: "Medium Term Accommodation (MTA)", status: "5 placements", tone: "open", note: "Available now for up to 90-day transitional stays." },
  { name: "Respite / Short Term Accommodation (STA)", status: "2 beds", tone: "limited", note: "Limited weekend availability — book early." },
  { name: "In-Home Supports", status: "Open", tone: "open", note: "Taking on new participants across the region." },
  { name: "Group & Centre-Based Activities", status: "Open", tone: "open", note: "New enrolments welcome for weekly programs." },
  { name: "SIL Accommodation (new intakes)", status: "Waitlist", tone: "full", note: "Currently at capacity — join our waitlist for the next opening." },
];

const toneStyles = {
  open: "bg-brand-green/15 text-green-800",
  limited: "bg-brand-orange/15 text-orange-800",
  full: "bg-brand-pink/15 text-pink-800",
};

export default function CurrentCapacity() {
  return (
    <div>
      <PageHero
        eyebrow="Current Capacity"
        icon="fa-solid fa-chart-simple"
        title="Current Capacity & Vacancies"
        subtitle="Up-to-date availability across our services. Last updated weekly — contact us to confirm live availability."
      />

      <section className="bg-cream py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white shadow-warm border border-cream-dark overflow-hidden">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-brand-teal text-white">
                  <th className="px-6 py-4 text-sm font-bold">Service</th>
                  <th className="px-6 py-4 text-sm font-bold">Availability</th>
                  <th className="px-6 py-4 text-sm font-bold hidden sm:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.name} className={i !== rows.length - 1 ? "border-b border-cream-dark" : ""}>
                    <td className="px-6 py-4 text-sm font-semibold text-stone-800">{r.name}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${toneStyles[r.tone]}`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-stone-600 hidden sm:table-cell">{r.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-14 text-center rounded-3xl bg-brand-orange/10 p-12">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mb-3">Don't see what you're looking for?</h2>
            <p className="text-stone-600 max-w-xl mx-auto mb-8">
              Availability changes often. Contact our intake team directly for the most current
              vacancy information.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-brand-teal px-7 py-3.5 text-sm font-bold text-white shadow-warm hover:brightness-110">
                Contact Us <i className="fa-solid fa-arrow-right" />
              </Link>
              <Link to="/participant-referral" className="inline-flex items-center gap-2 rounded-full bg-brand-pink px-7 py-3.5 text-sm font-bold text-white shadow-warm hover:brightness-110">
                Make a Referral <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

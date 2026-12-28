import { Link } from "react-router-dom";
import { toneClasses } from "../data/services";

export default function ServiceCard({ slug, icon, name, card, tone = "blue" }) {
  const tones = toneClasses[tone] ?? toneClasses.blue;
  return (
    <Link
      to={`/services/${slug}`}
      className="group flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-warm border border-cream-dark transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl ${tones.bg} ${tones.text}`}>
        <i className={icon} />
      </div>
      <div className="flex-1">
        <h3 className="mb-1.5 font-serif text-lg font-bold text-stone-800">{name}</h3>
        <p className="text-sm leading-relaxed text-stone-600">{card}</p>
      </div>
      <span className={`text-sm font-bold ${tones.text} group-hover:text-brand-orange`}>
        Learn more <i className="fa-solid fa-arrow-right text-xs ml-1" />
      </span>
    </Link>
  );
}

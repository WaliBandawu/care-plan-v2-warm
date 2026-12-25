export default function ServiceCard({ icon, title, description, iconBgClass = 'bg-brand-blue/10' }) {
  return (
    <div className="flex gap-5 rounded-2xl bg-white p-6 shadow-sm border border-cream-dark items-start">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-3xl ${iconBgClass}`}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div>
        <h3 className="mb-1.5 font-serif text-lg font-bold text-stone-800">{title}</h3>
        <p className="text-sm leading-relaxed text-stone-600">{description}</p>
      </div>
    </div>
  )
}

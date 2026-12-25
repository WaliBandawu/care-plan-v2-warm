export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
        {eyebrow && (
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-brand-orange">{eyebrow}</p>
        )}
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-stone-800">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="mt-8 flex justify-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-10 rounded-full bg-brand-orange" />
          <span className="h-1.5 w-10 rounded-full bg-brand-green" />
          <span className="h-1.5 w-10 rounded-full bg-brand-teal" />
        </div>
      </div>
    </section>
  )
}

import WaveDivider from "./WaveDivider";

export default function PageHero({ eyebrow, title, subtitle, icon = "fa-solid fa-heart" }) {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="blob h-80 w-80 bg-brand-orange/15 -top-24 -right-20" />
      <div className="blob h-56 w-56 bg-brand-green/15 -bottom-16 -left-16" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-20 md:py-24 text-center">
        {eyebrow && (
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-brand-teal shadow-warm">
            <i className={icon} /> {eyebrow}
          </span>
        )}
        <h1 className="font-serif text-4xl md:text-5xl font-bold tracking-tight text-stone-800">{title}</h1>
        {subtitle && <p className="mt-5 text-lg text-stone-600 max-w-2xl mx-auto">{subtitle}</p>}
        <div className="mt-8 flex justify-center gap-2" aria-hidden="true">
          <span className="h-1.5 w-10 rounded-full bg-brand-orange" />
          <span className="h-1.5 w-10 rounded-full bg-brand-green" />
          <span className="h-1.5 w-10 rounded-full bg-brand-teal" />
        </div>
      </div>
      <WaveDivider />
    </section>
  );
}

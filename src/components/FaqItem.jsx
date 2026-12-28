import { useState } from "react";

export default function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl bg-white border border-cream-dark shadow-warm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-serif font-bold text-stone-800"
      >
        <span>{question}</span>
        <i className={`fa-solid fa-plus text-brand-orange transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm leading-relaxed text-stone-600">{answer}</div>
      )}
    </div>
  );
}

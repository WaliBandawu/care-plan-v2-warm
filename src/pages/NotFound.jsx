import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-32 text-center bg-cream">
      <p className="font-serif text-6xl font-bold text-brand-teal mb-4">404</p>
      <h1 className="text-2xl font-bold text-stone-800 mb-4">Page Not Found</h1>
      <p className="text-stone-600 mb-8">Sorry, we couldn't find the page you were looking for.</p>
      <Link to="/" className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-7 py-3.5 text-sm font-bold text-white shadow-warm">
        Back to Home <i className="fa-solid fa-arrow-right" />
      </Link>
    </div>
  );
}

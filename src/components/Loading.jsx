import { Link } from "react-router-dom";

export default function Loading({ label = "Loading" }) {
  return (
    <div className="flex min-h-[40vh] flex-col items-center justify-center gap-4 py-16">
      <div className="h-8 w-8 animate-spin rounded-full border border-beige border-t-burgundy" />
      <p className="eyebrow">{label}</p>
    </div>
  );
}

export function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <div className="py-20 text-center">
      <h3 className="text-2xl">We couldn't load this</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-burgundy/70">{message}</p>
      {onRetry && <button onClick={onRetry} className="btn-outline mt-6">Try again</button>}
    </div>
  );
}

export function EmptyState({ title, text, to, action }) {
  return (
    <div className="py-20 text-center">
      <h3 className="text-2xl">{title}</h3>
      {text && <p className="mx-auto mt-2 max-w-md text-sm text-burgundy/70">{text}</p>}
      {to && <Link to={to} className="btn-solid mt-6">{action}</Link>}
    </div>
  );
}

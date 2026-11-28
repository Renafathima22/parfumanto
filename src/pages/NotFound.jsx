import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="px-5 py-24 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-3 text-6xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-sm text-burgundy/70">The page you're looking for has drifted away like a faint top note.</p>
      <Link to="/" className="btn-solid mt-8">Back to Home</Link>
    </div>
  );
}

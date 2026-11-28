import { Instagram, Send } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  ["Shop", "/shop"],
  ["Brands", "/brands"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer className="bg-burgundy text-cream">
      <div className="container-luxe py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <Link to="/" className="font-serif text-2xl tracking-[0.25em]">
            PARFUMANTO
          </Link>
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            {links.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="text-[11px] uppercase tracking-[0.18em] transition hover:text-gold"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="flex gap-5">
            {[Instagram,   Send].map((Icon, i) => (
              <a
                key={i}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label="Social link"
                className="transition hover:text-gold"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-cream/15 pt-6 text-[10px] uppercase tracking-[0.15em] text-cream/60 md:flex-row">
          <p>© {new Date().getFullYear()} Parfumanto. All rights reserved.</p>
          <p className="flex gap-4">
            <Link to="/about#privacy" className="transition hover:text-gold">
              Privacy Policy

            </Link>
            <Link to="/about#terms" className="transition hover:text-gold">
              Terms of Service
            </Link>
          </p>
        </div>
      </div >
    </footer >
  );
}

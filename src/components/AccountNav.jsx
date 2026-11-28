import { NavLink } from "react-router-dom";

const tabs = [["Overview", "/account", true], ["Profile", "/account/profile"], ["Orders", "/account/orders"], ["Wishlist", "/wishlist"]];

export default function AccountNav() {
  return (
    <nav className="mb-10 flex gap-6 overflow-x-auto border-b border-beige">
      {tabs.map(([label, to, end]) => (
        <NavLink key={to} to={to} end={end}
          className={({ isActive }) => `whitespace-nowrap border-b-2 pb-3 text-[11px] uppercase tracking-[0.18em] ${isActive ? "border-burgundy" : "border-transparent text-burgundy/60 hover:text-burgundy"}`}>
          {label}
        </NavLink>
      ))}
    </nav>
  );
}

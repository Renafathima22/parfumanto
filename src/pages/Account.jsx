import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { User, Package, Heart, LogOut } from "lucide-react";
import { logout } from "../redux/authSlice";
import { selectWishlistCount } from "../redux/wishlistSlice";
import AccountNav from "../components/AccountNav";

export default function Account() {
  const user = useSelector((s) => s.auth.user);
  const wishCount = useSelector(selectWishlistCount);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cards = [
    [User, "My Profile", "Update your details & address", "/account/profile"],
    [Package, "My Orders", "Track past purchases & status", "/account/orders"],
    [Heart, "Wishlist", `${wishCount} item${wishCount === 1 ? "" : "s"} saved`, "/wishlist"],
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="container-luxe py-14">
      <p className="eyebrow">My Account</p>
      <h1 className="mb-8 mt-2 text-4xl">
        Welcome, {user?.username || "Member"}
      </h1>
      <AccountNav />
      <div className="grid gap-6 md:grid-cols-3">
        {cards.map(([Icon, title, desc, to]) => (
          <Link
            key={to}
            to={to}
            className="border border-beige bg-white/50 p-8 transition hover:border-gold hover:bg-cream"
          >
            <Icon size={26} strokeWidth={1.2} className="text-gold" />
            <h3 className="mt-4 text-2xl">{title}</h3>
            <p className="mt-1 text-sm text-burgundy/60">{desc}</p>
          </Link>
        ))}
      </div>
      <button onClick={handleLogout} className="btn-outline mt-10">
        <LogOut size={14} /> Logout
      </button>
    </div>
  );
}

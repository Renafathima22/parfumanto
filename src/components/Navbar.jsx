import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCategories } from "../hooks/useData";
import { logout } from "../redux/authSlice";
import { selectCartCount } from "../redux/cartSlice";
import { selectWishlistCount } from "../redux/wishlistSlice";
import SearchBar from "./SearchBar";

const navLinkClass = ({ isActive }) =>
  `text-[11px] uppercase tracking-[0.18em] transition-colors hover:text-gold ${isActive ? "text-gold font-medium" : "text-burgundy"
  }`;

const dropdownItemClass =
  "block w-full px-5 py-2.5 text-left text-[11px] uppercase tracking-[0.14em] text-burgundy transition hover:bg-cream hover:text-gold";

function AccountDropdownMenu({
  isAuthenticated,
  user,
  onClose,
  onLogout,
  isMobile = false,
}) {
  if (isAuthenticated) {
    return (
      <>
        {user?.username && (
          <p className="px-5 py-2 text-xs normal-case tracking-normal text-burgundy/60 border-b border-beige/40">
            {isMobile ? `Signed in as ${user.username}` : `Hello, ${user.username}`}
          </p>
        )}
        <Link to="/account" onClick={onClose} className={dropdownItemClass}>
          My Account
        </Link>
        <Link to="/account/profile" onClick={onClose} className={dropdownItemClass}>
          Profile
        </Link>
        <Link to="/account/orders" onClick={onClose} className={dropdownItemClass}>
          Orders
        </Link>
        <button onClick={onLogout} className={dropdownItemClass}>
          Logout
        </button>
      </>
    );
  }

  return (
    <>
      <Link to="/login" onClick={onClose} className={dropdownItemClass}>
        Login
      </Link>
      <Link to="/register" onClick={onClose} className={dropdownItemClass}>
        Create Account
      </Link>
    </>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const accountRef = useRef(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistCount);
  const { data: categories = [] } = useCategories();

  // Close account dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    }
    if (accountOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [accountOpen]);

  const closeMobile = () => setMobileOpen(false);
  const closeAll = () => {
    setAccountOpen(false);
    setMobileOpen(false);
  };

  const handleLogout = () => {
    dispatch(logout());
    closeAll();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Main Navbar */}
      <div className="border-b border-beige/70 bg-ivory text-burgundy">
        <div className="container-luxe flex h-[76px] items-center justify-between gap-4">
          <button
            className="shrink-0 md:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={22} strokeWidth={1.5} />
          </button>

          <Link
            to="/"
            className="shrink-0 font-serif text-xl tracking-[0.18em] text-burgundy sm:text-2xl"
            aria-label="Parfumanto home"
          >
            PARFUMANTO
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-6 md:flex lg:gap-8">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>

            <div className="group relative">
              <NavLink
                to="/shop"
                className={`${navLinkClass({ isActive: false })} flex items-center gap-1 py-3`}
              >
                Shop <ChevronDown size={12} />
              </NavLink>

              <div className="invisible absolute left-0 top-full z-50 pt-1 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="min-w-[190px] border border-beige bg-ivory py-2 shadow-lg">
                  <Link to="/shop" className={dropdownItemClass}>
                    All Fragrances
                  </Link>

                  {categories.map((category) => (
                    <Link
                      key={category.id}
                      to={`/shop/${category.id}`}
                      className={dropdownItemClass}
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink to="/brands" className={navLinkClass}>
              Brands
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          <div className="flex shrink-0 items-center justify-end gap-3 sm:gap-4 lg:gap-5">
            <button
              onClick={() => setSearchOpen((current) => !current)}
              className="transition hover:text-gold"
              aria-label="Toggle search"
            >
              <Search size={17} strokeWidth={1.5} />
            </button>

            <Link
              to="/wishlist"
              className="relative transition hover:text-gold"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart size={17} strokeWidth={1.5} />

              {wishlistCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] text-cream">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative transition hover:text-gold"
              aria-label={`Shopping bag, ${cartCount} items`}
            >
              <ShoppingBag size={18} strokeWidth={1.5} />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-burgundy px-1 text-[9px] text-cream">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="relative hidden sm:block" ref={accountRef}>
              <button
                onClick={() => setAccountOpen((current) => !current)}
                className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] transition hover:text-gold"
                aria-expanded={accountOpen}
              >
                <UserRound size={17} strokeWidth={1.5} />
                <span className="hidden lg:inline">My Account</span>
                <ChevronDown size={11} />
              </button>

              {accountOpen && (
                <div className="absolute right-0 top-full z-50 mt-3 min-w-[190px] border border-beige bg-ivory py-2 shadow-lg">
                  <AccountDropdownMenu
                    isAuthenticated={isAuthenticated}
                    user={user}
                    onClose={() => setAccountOpen(false)}
                    onLogout={handleLogout}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-beige/70 bg-cream">
            <div className="container-luxe flex items-center gap-4 py-3">
              <SearchBar
                autoFocus
                onDone={() => setSearchOpen(false)}
              />

              <button
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="hover:text-gold"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-burgundy/50 md:hidden"
          onClick={closeMobile}
        >
          <aside
            onClick={(event) => event.stopPropagation()}
            className="h-full w-[min(19rem,85vw)] overflow-y-auto bg-ivory p-6 shadow-xl"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="font-serif text-lg tracking-[0.2em]">
                PARFUMANTO
              </span>

              <button onClick={closeMobile} aria-label="Close menu">
                <X size={21} />
              </button>
            </div>

            <nav className="flex flex-col gap-5">
              <NavLink
                to="/"
                end
                onClick={closeMobile}
                className={navLinkClass}
              >
                Home
              </NavLink>

              <Link
                to="/shop"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                Shop – All Fragrances
              </Link>

              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/shop/${category.id}`}
                  onClick={closeMobile}
                  className="pl-4 text-[10px] uppercase tracking-[0.15em] text-burgundy/60 hover:text-gold"
                >
                  {category.name}
                </Link>
              ))}

              <Link
                to="/brands"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                Brands
              </Link>

              <Link
                to="/about"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                About
              </Link>

              <Link
                to="/contact"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                Contact
              </Link>

              <Link
                to="/wishlist"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                Wishlist ({wishlistCount})
              </Link>

              <Link
                to="/cart"
                onClick={closeMobile}
                className={navLinkClass({ isActive: false })}
              >
                Cart ({cartCount})
              </Link>

              <hr className="border-beige" />

              <p className="text-[10px] uppercase tracking-[0.18em] text-burgundy/50">
                My Account
              </p>

              <AccountDropdownMenu
                isAuthenticated={isAuthenticated}
                user={user}
                onClose={closeMobile}
                onLogout={handleLogout}
                isMobile
              />
            </nav>
          </aside>
        </div>
      )}
    </header>
  );
}

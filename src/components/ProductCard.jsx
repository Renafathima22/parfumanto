
import { Heart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { addCartItem } from "../redux/cartSlice";
import {
  addWishlistItem,
  removeWishlistItem,
} from "../redux/wishlistSlice";

import { formatCurrency } from "../utils/formatters";
import Stars from "./Stars";

export default function ProductCard({ product: p }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Get logged-in user
  const user = useSelector((state) => state.auth.user);

  const isAuth = useSelector(
    (state) => state.auth.isAuthenticated
  );

  // Check whether product is already in wishlist
  const wished = useSelector((state) =>
    state.wishlist.items.some(
      (item) => String(item.id) === String(p?.id)
    )
  );

  if (!p) return null;

  const price = Number(p.price) || 0;
  const originalPrice = Number(p.originalPrice) || 0;
  const sale = originalPrice > price;

  const brandSlug =
    p.brandId ||
    (p.brand
      ? p.brand.toLowerCase().replace(/\s+/g, "-")
      : "");

  // Redirect user to login
  const goToLogin = () => {
    navigate("/login", {
      state: {
        from: {
          pathname: location.pathname,
        },
      },
    });
  };

  // Add or remove product from wishlist
  const handleWishlist = () => {
    if (!isAuth || !user?.id) {
      goToLogin();
      return;
    }

    if (wished) {
      dispatch(
        removeWishlistItem({
          productId: p.id,
        })
      );
    } else {
      dispatch(
        addWishlistItem({
          userId: user.id,
          product: p,
        })
      );
    }
  };

  // Add product to cart
  const handleAddToCart = () => {
    if (!isAuth || !user?.id) {
      goToLogin();
      return;
    }

    if (Number(p.stock) === 0) return;

    dispatch(
      addCartItem({
        userId: user.id,
        product: p,
      })
    );
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-beige/40">
        <Link to={`/product/${p.id}`}>
          <img
            src={p.image}
            alt={p.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wished ? "Remove from wishlist" : "Add to wishlist"
          }
          className="absolute right-3 top-3 rounded-full bg-cream/90 p-2 text-burgundy transition hover:bg-burgundy hover:text-cream"
        >
          <Heart
            size={16}
            className={wished ? "fill-current" : ""}
          />
        </button>

        {sale && (
          <span className="absolute left-3 top-3 bg-burgundy px-2 py-1 text-[10px] uppercase tracking-widest text-cream">
            Sale
          </span>
        )}

        {Number(p.stock) === 0 && (
          <span className="absolute inset-x-0 bottom-0 bg-burgundy/80 py-2 text-center text-[11px] uppercase tracking-widest text-cream">
            Sold out
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <Link
          to={`/product/${p.id}`}
          className="font-serif text-lg leading-tight hover:text-gold"
        >
          {p.name}
        </Link>

        {brandSlug ? (
          <Link
            to={`/brands/${brandSlug}`}
            className="mt-0.5 text-xs text-burgundy/60 hover:text-gold"
          >
            {p.brand}
          </Link>
        ) : (
          <span className="mt-0.5 text-xs text-burgundy/60">
            {p.brand}
          </span>
        )}

        <div className="mt-2">
          <Stars rating={p.rating} reviews={p.reviews} />
        </div>

        <p className="mt-2 font-serif text-lg">
          {formatCurrency(price)}

          {sale && (
            <span className="ml-2 text-sm text-burgundy/40 line-through">
              {formatCurrency(originalPrice)}
            </span>
          )}
        </p>

        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={Number(p.stock) === 0}
            className="btn-outline flex-1"
          >
            {Number(p.stock) === 0
              ? "Out of Stock"
              : "Add to Cart"}
          </button>

          <Link
            to={`/product/${p.id}`}
            className="text-[11px] uppercase tracking-widest underline-offset-4 hover:underline"
          >
            View
          </Link>
        </div>
      </div>
    </article>
  );
}

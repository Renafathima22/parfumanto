
import { Heart, Minus, Plus, ShieldCheck, Truck } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import { addCartItem } from "../redux/cartSlice";
import {
  addWishlistItem,
  removeWishlistItem,
} from "../redux/wishlistSlice";

import Loading, { ErrorState } from "../components/Loading";
import ProductCard from "../components/ProductCard";
import Stars from "../components/Stars";
import { useProduct, useProducts } from "../hooks/useData";
import { formatCurrency } from "../utils/formatters";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Get logged-in user
  const user = useSelector((state) => state.auth.user);
  const isAuth = useSelector(
    (state) => state.auth.isAuthenticated
  );

  // Fetch product
  const {
    data: p,
    isLoading,
    isError,
    error,
    refetch,
  } = useProduct(id);

  // Fetch related products
  const { data: related = [] } = useProducts(
    { category: p?.category },
    { enabled: !!p?.category }
  );

  // Check wishlist
  const wished = useSelector((state) =>
    state.wishlist.items.some(
      (item) => String(item.id) === String(p?.id)
    )
  );

  if (isLoading) {
    return <Loading label="Loading fragrance details..." />;
  }

  if (isError || !p) {
    return (
      <ErrorState
        message={
          error?.message?.includes("404")
            ? "This fragrance could not be found."
            : error?.message || "Fragrance not found."
        }
        onRetry={refetch}
      />
    );
  }

  const price = Number(p.price) || 0;
  const originalPrice = Number(p.originalPrice) || 0;
  const sale = originalPrice > price;

  // If stock field is missing, use 99 as default
  const stock =
    p.stock == null ? 99 : Number(p.stock);

  const outOfStock = !Number.isFinite(stock) || stock <= 0;

  // Redirect guest users to login
  const goToLogin = () => {
    navigate("/login", {
      state: {
        from: {
          pathname: location.pathname,
        },
      },
    });
  };

  // Wishlist functionality
  const handleWishlist = async () => {
    if (!isAuth || !user?.id) {
      goToLogin();
      return;
    }

    try {
      if (wished) {
        await dispatch(
          removeWishlistItem({
            productId: p.id,
          })
        ).unwrap();
      } else {
        await dispatch(
          addWishlistItem({
            userId: user.id,
            product: p,
          })
        ).unwrap();
      }
    } catch (error) {
      console.error("Wishlist error:", error);
    }
  };

  // Add product to cart
  const add = async () => {
    if (!isAuth || !user?.id) {
      goToLogin();
      return;
    }

    if (outOfStock) return;

    try {
      await dispatch(
        addCartItem({
          userId: user.id,
          product: p,
          qty,
        })
      ).unwrap();

      setAdded(true);
      setTimeout(() => setAdded(false), 1800);
    } catch (error) {
      console.error("Add to cart failed:", error);
    }
  };

  // Buy now
  const buyNow = async () => {
    if (!isAuth || !user?.id) {
      goToLogin();
      return;
    }

    if (outOfStock) return;

    try {
      await dispatch(
        addCartItem({
          userId: user.id,
          product: p,
          qty,
        })
      ).unwrap();

      navigate("/cart");
    } catch (error) {
      console.error("Buy now failed:", error);
    }
  };

  return (
    <div className="container-luxe py-10">
      <p className="mb-6 text-xs text-burgundy/60">
        <Link to="/shop" className="hover:text-gold">
          Shop
        </Link>
        {" / "}
        <Link
          to={`/shop/${p.category}`}
          className="capitalize hover:text-gold"
        >
          {p.category}
        </Link>
        {" / "}
        {p.name}
      </p>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="aspect-[4/5] overflow-hidden bg-beige/40">
          <img
            src={p.image}
            alt={p.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center">
          <Link
            to={`/brands/${p.brandId}`}
            className="eyebrow hover:underline"
          >
            {p.brand}
          </Link>

          <h1 className="mt-2 text-4xl md:text-5xl">
            {p.name}
          </h1>

          <div className="mt-3">
            <Stars
              rating={p.rating}
              reviews={p.reviews}
              size={15}
            />
          </div>

          <p className="mt-5 font-serif text-3xl">
            {formatCurrency(price)}
            {sale && (
              <span className="ml-3 text-lg text-burgundy/40 line-through">
                {formatCurrency(originalPrice)}
              </span>
            )}
          </p>

          <p className="mt-5 text-sm leading-relaxed text-burgundy/80">
            {p.description}
          </p>

          {p.notes && p.notes.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {p.notes.map((n) => (
                <span
                  key={n}
                  className="border border-beige px-3 py-1 text-[11px] uppercase tracking-widest"
                >
                  {n}
                </span>
              ))}
            </div>
          )}

          <p className="mt-5 text-xs text-burgundy/70">
            Size: {p.size} ·{" "}
            {outOfStock
              ? "Out of stock"
              : stock < 10
                ? `Only ${stock} left`
                : "In stock"}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="flex items-center border border-beige">
              <button
                type="button"
                onClick={() =>
                  setQty((q) => Math.max(1, q - 1))
                }
                className="p-3 hover:text-gold"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>

              <span className="w-10 text-center text-sm">
                {qty}
              </span>

              <button
                type="button"
                onClick={() =>
                  setQty((q) => Math.min(stock, q + 1))
                }
                disabled={outOfStock || qty >= stock}
                className="p-3 hover:text-gold disabled:opacity-40"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>

            <button
              type="button"
              onClick={add}
              disabled={outOfStock}
              className="btn-solid flex-1"
            >
              {outOfStock
                ? "Out of Stock"
                : added
                  ? "Added ✓"
                  : "Add to Cart"}
            </button>

            <button
              type="button"
              onClick={handleWishlist}
              aria-label={
                wished
                  ? "Remove from wishlist"
                  : "Add to wishlist"
              }
              className="border border-beige p-3 hover:border-burgundy"
            >
              <Heart
                size={18}
                className={
                  wished
                    ? "fill-burgundy text-burgundy"
                    : ""
                }
              />
            </button>
          </div>

          <button
            type="button"
            onClick={buyNow}
            disabled={outOfStock}
            className="btn-outline mt-3 w-full"
          >
            Buy Now
          </button>

          <div className="mt-8 grid gap-3 border-t border-beige pt-6 text-xs text-burgundy/70 sm:grid-cols-2">
            <p className="flex items-center gap-2">
              <Truck size={16} />
              Complimentary delivery over $50
            </p>

            <p className="flex items-center gap-2">
              <ShieldCheck size={16} />
              100% authentic guaranteed
            </p>
          </div>
        </div>
      </div>

      {related.filter((r) => String(r.id) !== String(p.id)).length > 0 && (
        <section className="mt-20">
          <h2 className="section-title">You May Also Like</h2>

          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
            {related
              .filter((r) => String(r.id) !== String(p.id))
              .slice(0, 4)
              .map((r) => (
                <ProductCard key={r.id} product={r} />
              ))}
          </div>
        </section>
      )}
    </div>
  );
}

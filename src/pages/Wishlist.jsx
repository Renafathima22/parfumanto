
import { useSelector } from "react-redux";
import { EmptyState } from "../components/Loading";
import PageHeader from "../components/PageHeader";
import ProductCard from "../components/ProductCard";

export default function Wishlist() {
  const items = useSelector((state) => state.wishlist.items);
  const loading = useSelector((state) => state.wishlist.loading);
  const error = useSelector((state) => state.wishlist.error);

  return (
    <>
      <PageHeader
        eyebrow="Wishlist"
        title="Your Favourites"
        text={`${items.length} saved fragrance${items.length === 1 ? "" : "s"}`}
      />

      <div className="container-luxe py-14">
        {loading ? (
          <p className="py-10 text-center text-sm text-burgundy/60">
            Loading your wishlist...
          </p>
        ) : error ? (
          <p className="py-10 text-center text-sm text-red-600">
            {error}
          </p>
        ) : items.length === 0 ? (
          <EmptyState
            title="Your wishlist is empty"
            text="Tap the heart on any fragrance to save it here."
            to="/shop"
            action="Discover fragrances"
          />
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-6">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

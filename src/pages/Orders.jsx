import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useOrders } from "../hooks/useData";
import AccountNav from "../components/AccountNav";
import Loading, { ErrorState, EmptyState } from "../components/Loading";
import { formatDate, formatCurrency } from "../utils/formatters";

export default function Orders() {
  const user = useSelector((s) => s.auth.user);
  const { data, isLoading, isError, error, refetch } = useOrders(user?.id);

  return (
    <div className="container-luxe py-14">
      <p className="eyebrow">My Account</p>
      <h1 className="mb-8 mt-2 text-4xl">My Orders</h1>
      <AccountNav />

      {isLoading && <Loading label="Loading your orders..." />}
      {isError && <ErrorState message={error?.message} onRetry={refetch} />}
      {!isLoading && !isError && data?.length === 0 && (
        <EmptyState
          title="No orders yet"
          text="Your purchases will appear here."
          to="/shop"
          action="Start shopping"
        />
      )}

      <div className="space-y-6">
        {data?.map((o) => (
          <div key={o.id} className="border border-beige bg-white/50 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-beige pb-4">
              <div>
                <p className="font-serif text-xl">Order #{o.id}</p>
                <p className="text-xs text-burgundy/60">{formatDate(o.date)}</p>
              </div>
              <span className="bg-cream px-3 py-1 text-[11px] uppercase tracking-widest text-burgundy">
                {o.status || "Processing"}
              </span>
              <p className="font-serif text-xl">{formatCurrency(o.total)}</p>
            </div>
            <ul className="mt-4 space-y-3">
              {o.items?.map((i) => (
                <li key={i.id} className="flex items-center gap-4 text-sm">
                  <img src={i.image} alt={i.name} className="h-14 w-12 bg-beige/40 object-cover" />
                  <Link to={`/product/${i.id}`} className="flex-1 hover:text-gold">
                    {i.name}{" "}
                    <span className="text-burgundy/50">× {i.quantity}</span>
                  </Link>
                  <span>{formatCurrency(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

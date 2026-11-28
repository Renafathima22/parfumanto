import { Link, useParams } from "react-router-dom";
import { CheckCircle, Package, ArrowRight } from "lucide-react";
import Loading, { ErrorState } from "../components/Loading";
import { useOrder } from "../hooks/useData";
import { formatDate, formatCurrency } from "../utils/formatters";

export default function OrderSuccess() {
  const { id } = useParams();
  const { data: order, isLoading, isError, error, refetch } = useOrder(id);

  if (isLoading) return <Loading label="Retrieving order details..." />;

  if (isError || !order) {
    return (
      <div className="container-luxe py-16">
        <ErrorState
          message={error?.message || "We could not find this order."}
          onRetry={refetch}
        />
      </div>
    );
  }

  const shippingInfo = order.shippingInfo || {};

  return (
    <div className="container-luxe py-14">
      {/* Success banner */}
      <div className="mx-auto max-w-2xl text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream text-gold">
          <CheckCircle size={36} />
        </div>
        <p className="eyebrow mt-5">Thank you for your purchase</p>
        <h1 className="mt-2 text-4xl md:text-5xl">Order Confirmed</h1>
        <p className="mt-3 text-sm text-burgundy/70">
          Your order <span className="font-medium text-burgundy">#{order.id}</span> has been received and is now being prepared with exceptional care.
        </p>
        <p className="mt-1 text-xs text-burgundy/50">
          A confirmation receipt has been sent to{" "}
          <span className="font-medium text-burgundy">{order.email}</span>.
        </p>
      </div>

      {/* Order Details Grid */}
      <div className="mx-auto mt-12 grid max-w-4xl gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* Items card */}
          <div className="border border-beige bg-white/50 p-6">
            <div className="flex items-center justify-between border-b border-beige pb-4">
              <h2 className="font-serif text-xl">Items Ordered</h2>
              <span className="bg-cream px-3 py-1 text-[10px] uppercase tracking-widest text-burgundy">
                {order.status || "Processing"}
              </span>
            </div>

            <ul className="mt-4 divide-y divide-beige/60">
              {order.items?.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-3 text-sm">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-14 bg-beige/40 object-cover"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.id}`}
                      className="font-serif text-base hover:text-gold"
                    >
                      {item.name}
                    </Link>
                    <p className="text-xs text-burgundy/60">
                      {item.brand} · Qty: {item.quantity}
                    </p>
                  </div>
                  <span className="font-medium">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Shipping & Payment details card */}
          <div className="grid gap-6 border border-beige bg-white/50 p-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-burgundy/60">
                Delivery Address
              </h3>
              <p className="mt-2 font-medium text-burgundy">
                {shippingInfo.fullName}
              </p>
              <p className="mt-1 text-sm text-burgundy/75">
                {shippingInfo.address}
                {shippingInfo.city && `, ${shippingInfo.city}`}
                {shippingInfo.zip && ` ${shippingInfo.zip}`}
              </p>
              {shippingInfo.phone && (
                <p className="mt-1 text-xs text-burgundy/60">
                  Tel: {shippingInfo.phone}
                </p>
              )}
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-burgundy/60">
                Payment & Date
              </h3>
              <p className="mt-2 text-sm text-burgundy">
                Method: <span className="font-medium">{shippingInfo.payment || "Cash on Delivery"}</span>
              </p>
              <p className="mt-1 text-sm text-burgundy/75">
                Placed on: {formatDate(order.date)}
              </p>
            </div>
          </div>
        </div>

        {/* Order Summary sidebar */}
        <aside className="h-fit border border-beige bg-cream p-6">
          <h2 className="font-serif text-2xl">Summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-burgundy/70">Subtotal</dt>
              <dd className="font-medium">{formatCurrency(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-burgundy/70">Shipping</dt>
              <dd className="font-medium">
                {order.shipping === 0 ? "Complimentary" : formatCurrency(order.shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-beige pt-3 font-serif text-xl">
              <dt>Total</dt>
              <dd>{formatCurrency(order.total)}</dd>
            </div>
          </dl>

          <div className="mt-8 space-y-3">
            <Link
              to="/account/orders"
              className="btn-solid flex w-full items-center justify-center gap-2"
            >
              <Package size={15} /> View My Orders
            </Link>
            <Link
              to="/shop"
              className="btn-outline flex w-full items-center justify-center gap-2"
            >
              Continue Shopping <ArrowRight size={13} />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

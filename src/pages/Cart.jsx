
import { Minus, Plus, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { EmptyState } from "../components/Loading";
import PageHeader from "../components/PageHeader";

import {
  calcShipping,
  clearCart,
  FREE_SHIPPING_MIN,
  removeCartItem,
  selectCartItems,
  selectCartSubtotal,
  updateCartQuantity,
} from "../redux/cartSlice";

import { formatCurrency } from "../utils/formatters";

export default function Cart() {
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const shipping = calcShipping(subtotal);

  const handleRemove = (item) => {
    dispatch(removeCartItem(item.cartId));
  };

  const handleQuantity = (item, change) => {
    const newQuantity = item.quantity + change;

    if (newQuantity < 1) return;

    dispatch(
      updateCartQuantity({
        cartId: item.cartId,
        quantity: newQuantity,
      })
    );
  };

  const handleClearCart = () => {
    if (user?.id) {
      dispatch(clearCart(user.id));
    }
  };

  if (items.length === 0) {
    return (
      <>
        <PageHeader eyebrow="Cart" title="Your Cart" />
        <EmptyState
          title="Your cart is empty"
          text="Find a fragrance that stays with you."
          to="/shop"
          action="Continue shopping"
        />
      </>
    );
  }

  return (
    <>
      <PageHeader eyebrow="Cart" title="Your Cart" />

      <div className="container-luxe grid gap-12 py-12 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ul className="divide-y divide-beige border-y border-beige">
            {items.map((item) => (
              <li key={item.cartId} className="flex gap-4 py-5">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 bg-beige/40 object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex justify-between gap-3">
                    <div>
                      <Link
                        to={`/product/${item.id}`}
                        className="font-serif text-xl hover:text-gold"
                      >
                        {item.name}
                      </Link>

                      <p className="text-xs text-burgundy/60">
                        {item.brand}
                      </p>
                    </div>

                    <button
                      onClick={() => handleRemove(item)}
                      aria-label="Remove item"
                      className="text-burgundy/60 hover:text-burgundy"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center border border-beige">
                      <button
                        onClick={() => handleQuantity(item, -1)}
                        className="p-2 hover:text-gold"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>

                      <span className="w-8 text-center text-sm">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => handleQuantity(item, 1)}
                        className="p-2 hover:text-gold"
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <p className="font-serif text-lg">
                      {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <button
            onClick={handleClearCart}
            className="mt-4 text-xs underline text-burgundy/70 hover:text-burgundy"
          >
            Clear cart
          </button>
        </div>

        <aside className="h-fit bg-cream p-6">
          <h3 className="text-2xl">Order Summary</h3>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>

            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>
                {shipping === 0
                  ? "Complimentary"
                  : formatCurrency(shipping)}
              </dd>
            </div>

            <div className="flex justify-between border-t border-beige pt-3 font-serif text-xl">
              <dt>Total</dt>
              <dd>{formatCurrency(subtotal + shipping)}</dd>
            </div>
          </dl>

          {shipping > 0 && (
            <p className="mt-3 text-xs text-burgundy/70">
              Add {formatCurrency(FREE_SHIPPING_MIN - subtotal)} more for
              complimentary shipping.
            </p>
          )}

          <button
            onClick={() => navigate("/checkout")}
            className="btn-solid mt-6 w-full"
          >
            Proceed to Checkout
          </button>

          <Link
            to="/shop"
            className="mt-3 block text-center text-xs underline text-burgundy/70 hover:text-burgundy"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </>
  );
}

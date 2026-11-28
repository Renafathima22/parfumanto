import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  selectCartItems,
  selectCartSubtotal,
  calcShipping,
  clearCart,
} from "../redux/cartSlice";
import { useCreateOrder } from "../hooks/useData";
import PageHeader from "../components/PageHeader";
import { EmptyState } from "../components/Loading";
import { formatCurrency } from "../utils/formatters";

export default function Checkout() {
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const user = useSelector((s) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { mutate, isPending, error } = useCreateOrder();

  const shipping = calcShipping(subtotal);
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    fullName: user?.username || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: "",
    zip: "",
    payment: "Cash on Delivery",
  });
  const [errors, setErrors] = useState({});

  const change = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is empty"
        text="Add a fragrance before checking out."
        to="/shop"
        action="Shop now"
      />
    );
  }

  const submit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      errs.fullName = "Enter your full name.";
    }
    if (!/^[+\d][\d\s-]{6,}$/.test(form.phone.trim())) {
      errs.phone = "Enter a valid phone number.";
    }
    if (!form.address.trim() || form.address.trim().length < 5) {
      errs.address = "Enter your street address.";
    }
    if (!form.city.trim()) {
      errs.city = "Enter your city.";
    }
    if (!/^[\w\s-]{3,10}$/.test(form.zip.trim())) {
      errs.zip = "Enter a valid postal code.";
    }
    setErrors(errs);
    if (Object.keys(errs).length) return;

    mutate(
      {
        userId: user?.id,
        email: user?.email,
        items,
        subtotal,
        shipping,
        total,
        shippingInfo: form,
      },
      {
        onSuccess: (order) => {
          dispatch(clearCart());
          navigate(`/order-success/${order.id}`, { replace: true });
        },
      }
    );
  };

  const f = (name, label, props = {}) => (
    <div className={props.wide ? "sm:col-span-2" : ""}>
      <label className="mb-1 block text-[11px] uppercase tracking-widest text-burgundy/80">
        {label}
      </label>
      <input
        name={name}
        value={form[name]}
        onChange={change}
        className="input-luxe"
      />
      {errors[name] && (
        <p className="mt-1 text-xs text-red-800">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <>
      <PageHeader eyebrow="Checkout" title="Complete Your Order" />
      <form
        onSubmit={submit}
        noValidate
        className="container-luxe grid gap-12 py-12 lg:grid-cols-3"
      >
        <div className="lg:col-span-2">
          <h3 className="mb-5 text-2xl">Shipping details</h3>
          <div className="grid gap-5 sm:grid-cols-2">
            {f("fullName", "Full name", { wide: true })}
            {f("phone", "Phone")}
            {f("zip", "Postal code")}
            {f("address", "Address", { wide: true })}
            {f("city", "City", { wide: true })}
          </div>
          <h3 className="mb-4 mt-10 text-2xl">Payment Method</h3>
          {["Cash on Delivery", "Bank Transfer"].map((m) => (
            <label
              key={m}
              className="mb-2 flex cursor-pointer items-center gap-3 border border-beige bg-white/50 p-4 text-sm hover:border-gold"
            >
              <input
                type="radio"
                name="payment"
                value={m}
                checked={form.payment === m}
                onChange={change}
                className="accent-burgundy"
              />{" "}
              {m}
            </label>
          ))}
        </div>
        <aside className="h-fit bg-cream p-6">
          <h3 className="text-2xl">Your order</h3>
          <ul className="mt-4 space-y-3 text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3">
                <span>
                  {i.name} × {i.quantity}
                </span>
                <span>{formatCurrency(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-beige pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{formatCurrency(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? "Complimentary" : formatCurrency(shipping)}</dd>
            </div>
            <div className="flex justify-between font-serif text-xl">
              <dt>Total</dt>
              <dd>{formatCurrency(total)}</dd>
            </div>
          </dl>
          {error && <p className="mt-3 text-sm text-red-800">{error.message}</p>}
          <button
            disabled={isPending}
            className="btn-solid mt-6 w-full"
          >
            {isPending ? "Placing order..." : "Place Order"}
          </button>
          <Link to="/cart" className="mt-3 block text-center text-xs underline">
            Back to cart
          </Link>
        </aside>
      </form>
    </>
  );
}

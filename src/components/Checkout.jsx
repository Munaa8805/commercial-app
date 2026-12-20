import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import OrderSummary from "./OrderSummary";
import { formatPrice } from "../lib/product";

const Field = ({ label, name, value, onChange, className = "", ...rest }) => (
  <div className={className}>
    <label htmlFor={name} className="field-label">{label}</label>
    <input id={name} name={name} value={value} onChange={onChange} required className="field" {...rest} />
  </div>
);

const Checkout = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zipCode: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placed, setPlaced] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setPlaced({ total: getTotalPrice(), email: formData.email });
    clearCart();
    setIsSubmitting(false);
  };

  if (placed) {
    return (
      <div className="page py-16">
        <h1 className="page-title">Order placed</h1>
        <p className="mt-4 max-w-lg text-lg text-steel">
          Your total was <span className="num font-semibold text-ink">{formatPrice(placed.total)}</span>. A
          confirmation is on its way to {placed.email}.
        </p>
        <button onClick={() => navigate("/")} className="btn-primary mt-8">Back to shop</button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="page py-16">
        <h1 className="page-title">Nothing to check out</h1>
        <p className="mt-4 text-lg text-steel">Your cart is empty.</p>
        <Link to="/" className="btn-primary mt-8">Browse products</Link>
      </div>
    );
  }

  const f = (name) => ({ name, value: formData[name], onChange: handleChange });

  return (
    <div className="page py-12">
      <h1 className="page-title mb-10">Checkout</h1>
      <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-10">
          <fieldset>
            <legend className="mb-5 text-lg font-bold">Shipping</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" autoComplete="name" className="sm:col-span-2" {...f("name")} />
              <Field label="Email" type="email" autoComplete="email" className="sm:col-span-2" {...f("email")} />
              <Field label="Street address" autoComplete="street-address" className="sm:col-span-2" {...f("address")} />
              <Field label="City" autoComplete="address-level2" {...f("city")} />
              <Field label="ZIP code" autoComplete="postal-code" inputMode="numeric" {...f("zipCode")} />
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-5 text-lg font-bold">Payment</legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Card number" placeholder="1234 5678 9012 3456" autoComplete="cc-number" inputMode="numeric" className="sm:col-span-2" {...f("cardNumber")} />
              <Field label="Expiry date" placeholder="MM/YY" autoComplete="cc-exp" {...f("expiryDate")} />
              <Field label="Security code" placeholder="123" autoComplete="cc-csc" inputMode="numeric" {...f("cvv")} />
            </div>
          </fieldset>

          <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-base sm:w-auto sm:px-10">
            {isSubmitting ? "Placing order…" : `Place order, ${formatPrice(getTotalPrice())}`}
          </button>
        </form>

        <OrderSummary items={items} total={getTotalPrice()} showItems />
      </div>
    </div>
  );
};

export default Checkout;

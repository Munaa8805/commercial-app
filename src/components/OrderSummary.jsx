import React from "react";
import { formatPrice } from "../lib/product";

const OrderSummary = ({ items, total, children, showItems = false }) => (
  <aside className="panel num p-6 lg:sticky lg:top-24">
    <h2 className="text-lg font-bold">Order summary</h2>
    {showItems && (
      <ul className="mt-4 space-y-2 border-b border-rule pb-4 text-sm">
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4">
            <span className="text-steel">
              {item.name} <span className="whitespace-nowrap">× {item.quantity}</span>
            </span>
            <span>{formatPrice(item.price * item.quantity)}</span>
          </li>
        ))}
      </ul>
    )}
    <dl className="mt-4 space-y-2 text-[0.95rem]">
      <div className="flex justify-between">
        <dt className="text-steel">Subtotal</dt>
        <dd>{formatPrice(total)}</dd>
      </div>
      <div className="flex justify-between">
        <dt className="text-steel">Shipping</dt>
        <dd>Free</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-rule pt-3">
        <dt className="font-semibold">Total</dt>
        <dd className="condensed text-3xl font-bold">{formatPrice(total)}</dd>
      </div>
    </dl>
    {children && <div className="mt-6 space-y-3">{children}</div>}
  </aside>
);

export default OrderSummary;

import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";
import OrderSummary from "./OrderSummary";
import { formatPrice } from "../lib/product";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, getTotalItems, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="page py-16">
        <h1 className="page-title">Your cart is empty</h1>
        <p className="mt-4 max-w-md text-lg text-steel">Add products from the shop and they'll appear here.</p>
        <Link to="/" className="btn-primary mt-8">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="page py-12">
      <div className="mb-8 flex items-end justify-between gap-4">
        <h1 className="page-title">Cart</h1>
        <p className="num text-steel">{getTotalItems()} {getTotalItems() === 1 ? "item" : "items"}</p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <ul className="border-t border-rule">
            {items.map((item) => (
              <li key={item.id} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-rule py-5 sm:grid-cols-[7rem_1fr_auto]">
                <ProductImage src={item.image} alt={item.name} compact className="aspect-square rounded-md" imgClassName="p-2" />
                <div className="min-w-0">
                  <p className="text-sm text-steel">{item.brand?.name}</p>
                  <Link to={`/product/${item._id || item.id}`} className="condensed text-xl font-bold leading-tight hover:underline">
                    {item.name}
                  </Link>
                  <p className="num mt-1 text-sm text-steel">{formatPrice(item.price)} each</p>
                  <div className="mt-3 flex items-center gap-5">
                    <div className="num inline-flex items-center rounded-md border border-rule bg-white">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="h-9 w-9 text-lg text-steel hover:text-ink"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        −
                      </button>
                      <span className="w-8 text-center font-semibold" aria-live="polite">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="h-9 w-9 text-lg text-steel hover:text-ink"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="btn-quiet text-sm">Remove</button>
                  </div>
                </div>
                <p className="condensed num col-start-2 text-2xl font-bold sm:col-start-3 sm:text-right">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>
          <button onClick={clearCart} className="btn-quiet mt-5 text-sm">Empty cart</button>
        </div>

        <OrderSummary items={items} total={getTotalPrice()}>
          <Link to="/checkout" className="btn-primary w-full py-3.5 text-base">Go to checkout</Link>
          <Link to="/" className="btn-secondary w-full">Keep shopping</Link>
        </OrderSummary>
      </div>
    </div>
  );
};

export default Cart;

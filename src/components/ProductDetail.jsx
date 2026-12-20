import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useProduct } from "../context/ProductContext";
import ProductImage from "./ProductImage";
import { formatPrice, productImages, stockStatus } from "../lib/product";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart, items } = useCart();
  const { products, status } = useProduct();
  const product = products.find((p) => p._id === id);
  const [active, setActive] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const t = setTimeout(() => setJustAdded(false), 2400);
    return () => clearTimeout(t);
  }, [justAdded]);

  if (status === "loading") {
    return <p className="page py-24 text-center text-steel" role="status">Loading product…</p>;
  }

  if (!product) {
    return (
      <div className="page py-24">
        <h1 className="page-title">Product not found</h1>
        <p className="mt-4 text-steel">It may have been removed from the catalog.</p>
        <Link to="/" className="btn-primary mt-8">Back to shop</Link>
      </div>
    );
  }

  const images = productImages(product);
  const stock = stockStatus(product.quantity);
  const inCart = items.find((i) => i.id === product.id)?.quantity || 0;

  const specs = [
    ["Brand", product.brand?.name],
    ["Category", product.category?.name],
    [
      "Rating",
      product.ratingsQuantity
        ? `${product.ratingAverage.toFixed(1)} / 5 from ${product.ratingsQuantity} ${product.ratingsQuantity === 1 ? "review" : "reviews"}`
        : "No ratings yet",
    ],
    ["Stock", `${product.quantity || 0} units`],
    ["Shipping", "Free"],
  ];

  return (
    <div className="page pt-8">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-steel">
        <Link to="/" className="hover:text-ink">Shop</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span>{product.category?.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <ProductImage
            src={images[active]}
            resolved
            alt={product.name}
            className="aspect-square rounded-xl"
            imgClassName="p-10 sm:p-16"
          />
          {images.length > 1 && (
            <div className="mt-3 flex gap-3" role="group" aria-label="Product photos">
              {images.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={active === i}
                  className={`rounded-md border-2 ${active === i ? "border-ink" : "border-transparent hover:border-rule"}`}
                >
                  <ProductImage src={src} resolved compact alt="" className="h-20 w-20 rounded" imgClassName="p-2" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:pt-4">
          <p className="text-steel">{product.brand?.name}</p>
          <h1 className="condensed mt-1 text-5xl font-extrabold leading-[0.95] sm:text-6xl">{product.name}</h1>
          <p className="condensed num mt-6 text-4xl font-bold">{formatPrice(product.price)}</p>
          <p className={`mt-2 text-sm font-semibold ${stock.tone === "alert" ? "text-alert" : "text-ok"}`}>
            {stock.label}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => { addToCart(product); setJustAdded(true); }}
              disabled={!stock.available}
              className="btn-primary flex-1 py-3.5 text-base"
            >
              {stock.available ? "Add to cart" : "Sold out"}
            </button>
            <Link to="/cart" className="btn-secondary flex-1 py-3.5 text-base">
              Go to cart{inCart > 0 && <span className="num text-steel">({inCart})</span>}
            </Link>
          </div>
          <p aria-live="polite" className={`mt-3 h-5 text-sm text-ok transition-opacity duration-300 ${justAdded ? "opacity-100" : "opacity-0"}`}>
            {justAdded && `Added to cart. You have ${inCart} in your cart.`}
          </p>

          <dl className="num mt-8 border-t border-rule text-[0.95rem]">
            {specs.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-rule py-3">
                <dt className="text-steel">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-10 text-lg font-bold">About this product</h2>
          <p className="mt-2 max-w-[62ch] leading-relaxed text-ink/85">{product.description}</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

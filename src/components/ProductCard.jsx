import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";
import { formatPrice, stockStatus, ratingText } from "../lib/product";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const stock = stockStatus(product.quantity);

  return (
    <article className="group relative flex flex-col">
      <ProductImage
        src={product.image}
        alt={product.name}
        className="aspect-[4/5] rounded-lg"
        imgClassName="p-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-steel">{product.brand?.name}</p>
          <h3 className="condensed text-2xl font-bold leading-tight">
            <Link to={`/product/${product._id}`} className="after:absolute after:inset-0 focus:outline-none">
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="condensed num shrink-0 text-2xl font-bold">{formatPrice(product.price)}</p>
      </div>
      <div className="mt-2 flex items-center justify-between text-sm">
        <span className="text-steel">
          {ratingText(product)}
          <span className={`ml-3 ${stock.tone === "alert" ? "text-alert" : "text-ok"}`}>{stock.label}</span>
        </span>
        <button
          onClick={() => addToCart(product)}
          disabled={!stock.available}
          className="relative z-10 font-semibold text-signal hover:text-signal-deep disabled:text-steel/50"
          aria-label={`Add ${product.name} to cart`}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
};

export default ProductCard;

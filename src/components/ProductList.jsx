import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";
import ProductImage from "./ProductImage";
import { useProduct } from "../context/ProductContext";
import { useCart } from "../context/CartContext";
import { formatPrice, stockStatus } from "../lib/product";

const SORTS = {
  price: { label: "Price", get: (p) => p.price },
  rating: { label: "Rating", get: (p) => (p.ratingsQuantity ? p.ratingAverage : -1) },
  stock: { label: "Stock", get: (p) => p.quantity || 0 },
};

const Segmented = ({ value, onChange, options, label }) => (
  <div role="group" aria-label={label} className="inline-flex rounded-md border border-rule bg-white/60 p-0.5">
    {options.map(([key, text]) => (
      <button
        key={key}
        onClick={() => onChange(key)}
        aria-pressed={value === key}
        className={`rounded px-3 py-1.5 text-sm font-semibold transition-colors ${
          value === key ? "bg-ink text-paper" : "text-steel hover:text-ink"
        }`}
      >
        {text}
      </button>
    ))}
  </div>
);

const SortHeader = ({ id, sort, setSort, className = "" }) => {
  const active = sort.key === id;
  const dir = active ? sort.dir : "none";
  return (
    <th scope="col" aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"} className={`px-4 py-3 font-semibold ${className}`}>
      <button
        onClick={() =>
          setSort({ key: id, dir: active && sort.dir === "asc" ? "desc" : "asc" })
        }
        className={`inline-flex items-center gap-1 ${active ? "text-ink" : "text-steel hover:text-ink"}`}
      >
        {SORTS[id].label}
        <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true" className="opacity-80">
          <path d="M5 1 9 5H1z" fill={dir === "asc" ? "currentColor" : "none"} stroke="currentColor" />
          <path d="M5 11 1 7h8z" fill={dir === "desc" ? "currentColor" : "none"} stroke="currentColor" />
        </svg>
      </button>
    </th>
  );
};

const CompareTable = ({ products, sort, setSort }) => {
  const { addToCart } = useCart();
  const hl = (id) => (sort.key === id ? "bg-marker/45" : "");

  return (
    <div className="overflow-x-auto rounded-lg border border-rule bg-white/70">
      <table className="num w-full min-w-[720px] text-left text-[0.95rem]">
        <caption className="sr-only">Products compared by price, rating and stock. Select a column to sort.</caption>
        <thead className="border-b border-rule text-sm">
          <tr>
            <th scope="col" className="px-4 py-3 font-semibold text-steel">Product</th>
            <th scope="col" className="px-4 py-3 font-semibold text-steel">Category</th>
            <SortHeader id="rating" sort={sort} setSort={setSort} />
            <SortHeader id="stock" sort={sort} setSort={setSort} />
            <SortHeader id="price" sort={sort} setSort={setSort} className="text-right" />
            <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const stock = stockStatus(p.quantity);
            return (
              <tr key={p._id} className="border-b border-rule last:border-0 hover:bg-white">
                <td className="px-4 py-3">
                  <Link to={`/product/${p._id}`} className="group flex items-center gap-4">
                    <ProductImage src={p.image} alt={p.name} compact className="h-14 w-14 shrink-0 rounded" imgClassName="p-1.5" />
                    <span>
                      <span className="block text-sm text-steel">{p.brand?.name}</span>
                      <span className="condensed text-lg font-bold leading-tight group-hover:underline">{p.name}</span>
                    </span>
                  </Link>
                </td>
                <td className="px-4 py-3 text-steel">{p.category?.name}</td>
                <td className={`px-4 py-3 ${hl("rating")}`}>
                  {p.ratingsQuantity ? (
                    <>
                      {p.ratingAverage.toFixed(1)}
                      <span className="text-steel"> / 5 from {p.ratingsQuantity}</span>
                    </>
                  ) : (
                    <span className="text-steel">None yet</span>
                  )}
                </td>
                <td className={`px-4 py-3 ${hl("stock")}`}>
                  {p.quantity || 0}
                  {stock.tone === "alert" && <span className="ml-2 text-sm text-alert">{stock.label}</span>}
                </td>
                <td className={`condensed px-4 py-3 text-right text-xl font-bold ${hl("price")}`}>
                  {formatPrice(p.price)}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => addToCart(p)}
                    disabled={!stock.available}
                    className="whitespace-nowrap font-semibold text-signal hover:text-signal-deep disabled:text-steel/50"
                    aria-label={`Add ${p.name} to cart`}
                  >
                    Add to cart
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const ProductList = () => {
  const { products, status } = useProduct();
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("All");
  const [view, setView] = useState("table");
  const [sort, setSort] = useState({ key: "price", dir: "desc" });

  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category?.name).filter(Boolean))],
    [products],
  );

  const visible = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const filtered = products.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.brand?.name?.toLowerCase().includes(q);
      return matchesSearch && (category === "All" || p.category?.name === category);
    });
    const get = SORTS[sort.key].get;
    return [...filtered].sort((a, b) => (sort.dir === "asc" ? get(a) - get(b) : get(b) - get(a)));
  }, [products, searchTerm, category, sort]);

  const prices = products.map((p) => p.price);

  return (
    <div className="page pt-12 sm:pt-16">
      <section className="grid gap-8 border-b border-rule pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <h1 className="condensed text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.015em]">
            Choose by the numbers.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-steel">
            Every product is listed with its price, rating and stock count. Sort the table to compare them side by side.
          </p>
        </div>
        {status === "ready" && products.length > 0 && (
          <dl className="num grid grid-cols-3 gap-8 text-sm lg:text-right">
            <div>
              <dt className="text-steel">Products</dt>
              <dd className="condensed text-2xl font-bold sm:text-3xl">{products.length}</dd>
            </div>
            <div>
              <dt className="text-steel">Categories</dt>
              <dd className="condensed text-2xl font-bold sm:text-3xl">{categories.length - 1}</dd>
            </div>
            <div>
              <dt className="text-steel">Price range</dt>
              <dd className="condensed whitespace-nowrap text-2xl font-bold sm:text-3xl">
                ${Math.min(...prices).toLocaleString()}–{Math.max(...prices).toLocaleString()}
              </dd>
            </div>
          </dl>
        )}
      </section>

      <section id="products" aria-label="Products" className="pt-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative block sm:w-80">
              <span className="sr-only">Search products</span>
              <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                placeholder="Search by name or brand"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="field pl-9"
              />
            </label>
            <Segmented
              label="Category"
              value={category}
              onChange={setCategory}
              options={categories.map((c) => [c, c])}
            />
          </div>
          <div className="flex items-center gap-3">
            {view === "grid" && (
              <label className="flex items-center gap-2 text-sm text-steel">
                Sort by
                <select
                  value={`${sort.key}-${sort.dir}`}
                  onChange={(e) => {
                    const [key, dir] = e.target.value.split("-");
                    setSort({ key, dir });
                  }}
                  className="field w-auto py-1.5"
                >
                  <option value="price-desc">Price, high to low</option>
                  <option value="price-asc">Price, low to high</option>
                  <option value="rating-desc">Rating</option>
                  <option value="stock-desc">Stock</option>
                </select>
              </label>
            )}
            <Segmented label="View" value={view} onChange={setView} options={[["table", "Table"], ["grid", "Photos"]]} />
          </div>
        </div>

        {status === "loading" ? (
          <p className="py-20 text-center text-steel" role="status">Loading products…</p>
        ) : status === "error" ? (
          <div className="panel px-6 py-16 text-center">
            <p className="font-semibold">Products couldn't be loaded.</p>
            <p className="mt-1 text-steel">Check your connection, then reload the page.</p>
          </div>
        ) : visible.length === 0 ? (
          <div className="panel px-6 py-16 text-center">
            <p className="font-semibold">No products match “{searchTerm || category}”.</p>
            <button onClick={() => { setSearchTerm(""); setCategory("All"); }} className="btn-quiet mt-2 text-signal">
              Clear filters
            </button>
          </div>
        ) : view === "table" ? (
          <CompareTable products={visible} sort={sort} setSort={setSort} />
        ) : (
          <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ProductList;

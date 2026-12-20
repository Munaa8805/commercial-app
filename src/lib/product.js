export const STORE_NAME = "Spec Room";
const API_HOST = "https://restapi.munaa.dev";

// The API returns images as absolute URLs, "/images/..." paths, or bare filenames.
export const imageUrl = (path) => {
  if (!path) return null;
  if (/^https?:\/\//.test(path)) {
    return path.includes("example.com") ? null : path;
  }
  if (path.startsWith("/")) return `${API_HOST}${path}`;
  return `${API_HOST}/images/products/${path}`;
};

export const productImages = (product) =>
  [product.image, ...(product.images || [])]
    .map(imageUrl)
    .filter((src, i, all) => src && all.indexOf(src) === i);

export const formatPrice = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value || 0,
  );

export const stockStatus = (quantity = 0) => {
  if (quantity <= 0) return { label: "Sold out", tone: "alert", available: false };
  if (quantity <= 5) return { label: `Only ${quantity} left`, tone: "alert", available: true };
  return { label: "In stock", tone: "ok", available: true };
};

export const ratingText = (product) =>
  product.ratingsQuantity > 0
    ? `${product.ratingAverage.toFixed(1)} of 5`
    : "No ratings yet";

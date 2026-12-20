import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../lib/product";

const FIELDS = [
  ["name", "Full name", "text", "name"],
  ["email", "Email", "email", "email"],
  ["phone", "Phone", "tel", "tel"],
  ["country", "Country", "text", "country-name"],
  ["address", "Street address", "text", "street-address"],
  ["city", "City", "text", "address-level2"],
  ["zipCode", "ZIP code", "text", "postal-code"],
];

const fromUser = (user) =>
  Object.fromEntries(FIELDS.map(([key]) => [key, user?.[key] || ""]));

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { getTotalItems, getTotalPrice } = useCart();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(fromUser(null));
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    if (user) setFormData(fromUser(user));
  }, [user]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (updateUser) updateUser(formData);
    setIsSaving(false);
    setIsEditing(false);
    setSuccessMessage("Details saved");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  if (!user) {
    return (
      <div className="page py-16">
        <h1 className="page-title">Your account</h1>
        <p className="mt-4 text-lg text-steel">Sign in to see and edit your details.</p>
        <Link to="/login" className="btn-primary mt-8">Sign in</Link>
      </div>
    );
  }

  const address = [formData.address, formData.city, formData.zipCode, formData.country].filter(Boolean).join(", ");

  return (
    <div className="page py-12">
      <h1 className="page-title">{user.name || "Your account"}</h1>
      <p className="mt-2 text-steel">{user.email}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_20rem]">
        <section aria-labelledby="details-title" className="max-w-2xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 id="details-title" className="text-lg font-bold">Your details</h2>
            {!isEditing && (
              <button onClick={() => setIsEditing(true)} className="btn-secondary px-4 py-2 text-sm">Edit details</button>
            )}
          </div>

          <p role="status" className="text-sm text-ok">{successMessage}</p>

          {isEditing ? (
            <form onSubmit={handleSubmit}>
              <div className="grid gap-4 sm:grid-cols-2">
                {FIELDS.map(([key, label, type, ac]) => (
                  <div key={key} className={key === "address" ? "sm:col-span-2" : ""}>
                    <label htmlFor={`p-${key}`} className="field-label">{label}</label>
                    <input
                      id={`p-${key}`}
                      type={type}
                      name={key}
                      autoComplete={ac}
                      value={formData[key]}
                      onChange={handleChange}
                      required={key === "name" || key === "email"}
                      className="field"
                    />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex gap-3">
                <button type="submit" disabled={isSaving} className="btn-primary">
                  {isSaving ? "Saving…" : "Save details"}
                </button>
                <button
                  type="button"
                  onClick={() => { setIsEditing(false); setFormData(fromUser(user)); }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <dl className="border-t border-rule">
              {[
                ["Full name", formData.name],
                ["Email", formData.email],
                ["Phone", formData.phone],
                ["Shipping address", address],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-rule py-3.5 sm:grid-cols-[11rem_1fr] sm:gap-4">
                  <dt className="text-steel">{k}</dt>
                  <dd className={v ? "" : "text-steel/70"}>{v || "Not added"}</dd>
                </div>
              ))}
            </dl>
          )}
        </section>

        <aside className="panel num h-fit p-6">
          <h2 className="text-lg font-bold">Your cart</h2>
          <p className="condensed mt-3 text-4xl font-bold">{formatPrice(getTotalPrice())}</p>
          <p className="text-steel">{getTotalItems()} {getTotalItems() === 1 ? "item" : "items"}</p>
          <div className="mt-6 space-y-3">
            <Link to="/cart" className="btn-primary w-full">Go to cart</Link>
            <Link to="/" className="btn-secondary w-full">Keep shopping</Link>
          </div>
          <p className="mt-6 text-sm text-steel">
            Need help? <Link to="/contact" className="text-signal hover:text-signal-deep">Contact support</Link>
          </p>
        </aside>
      </div>
    </div>
  );
};

export default Profile;

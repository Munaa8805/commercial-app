import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { STORE_NAME } from "../lib/product";

const navClass = ({ isActive }) =>
  `text-[0.95rem] font-semibold transition-colors ${
    isActive ? "text-ink" : "text-steel hover:text-ink"
  }`;

const Header = () => {
  const { getTotalItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const count = getTotalItems();
  const close = () => setIsMenuOpen(false);

  const CartLink = ({ className = "" }) => (
    <NavLink to="/cart" onClick={close} className={(s) => `${navClass(s)} inline-flex items-center gap-2 ${className}`}>
      Cart
      <span
        className={`num inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1.5 text-xs font-bold ${
          count > 0 ? "bg-ink text-paper" : "bg-table text-steel"
        }`}
        aria-label={`${count} items`}
      >
        {count}
      </span>
    </NavLink>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="page flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Link to="/" onClick={close} className="condensed text-2xl font-extrabold tracking-tight">
            {STORE_NAME}
          </Link>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            <NavLink to="/" end className={navClass}>Shop</NavLink>
            <NavLink to="/contact" className={navClass}>Contact</NavLink>
          </nav>
        </div>

        <div className="hidden items-center gap-7 md:flex">
          {isAuthenticated ? (
            <>
              <NavLink to="/profile" className={navClass}>
                {user?.name || user?.email}
              </NavLink>
              <button onClick={logout} className="btn-quiet">Sign out</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={navClass}>Sign in</NavLink>
              <NavLink to="/register" className={navClass}>Create account</NavLink>
            </>
          )}
          <CartLink />
        </div>

        <div className="flex items-center gap-5 md:hidden">
          <CartLink />
          <button
            onClick={() => setIsMenuOpen((o) => !o)}
            className="rounded p-1 text-ink"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.75}>
              {isMenuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" className="border-t border-rule md:hidden" aria-label="Mobile">
          <div className="page flex flex-col py-3">
            {[
              ["/", "Shop"],
              ["/contact", "Contact"],
              ...(isAuthenticated
                ? [["/profile", user?.name || "Your account"]]
                : [["/login", "Sign in"], ["/register", "Create account"]]),
            ].map(([to, label]) => (
              <NavLink key={to} to={to} end onClick={close} className={(s) => `${navClass(s)} py-3 text-lg`}>
                {label}
              </NavLink>
            ))}
            {isAuthenticated && (
              <button onClick={() => { logout(); close(); }} className="btn-quiet py-3 text-left text-lg">
                Sign out
              </button>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;

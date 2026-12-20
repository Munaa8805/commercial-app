import React from "react";
import { Link } from "react-router-dom";
import { STORE_NAME } from "../lib/product";

const Footer = () => (
  <footer className="mt-24 border-t border-rule">
    <div className="page grid gap-10 py-12 text-sm text-steel sm:grid-cols-[2fr_1fr_1fr]">
      <div className="max-w-sm">
        <p className="condensed mb-2 text-xl font-extrabold text-ink">{STORE_NAME}</p>
        <p>Electronics and gear, listed with the numbers you need to choose: price, rating and stock.</p>
      </div>
      <ul className="space-y-2">
        <li><Link to="/" className="hover:text-ink">Shop</Link></li>
        <li><Link to="/contact" className="hover:text-ink">Contact</Link></li>
        <li><a href="#" className="hover:text-ink">Privacy policy</a></li>
        <li><a href="#" className="hover:text-ink">Terms of service</a></li>
      </ul>
      <ul className="space-y-2">
        <li><a href="mailto:support@ecommerce.com" className="hover:text-ink">support@ecommerce.com</a></li>
        <li><a href="tel:+15551234567" className="hover:text-ink">(555) 123-4567</a></li>
        <li>Mon–Fri, 9 am to 6 pm</li>
      </ul>
    </div>
    <div className="page">
      <p className="border-t border-rule py-6 text-xs text-steel">© {new Date().getFullYear()} {STORE_NAME}</p>
    </div>
  </footer>
);

export default Footer;

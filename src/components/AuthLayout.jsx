import React from "react";

const AuthLayout = ({ title, intro, error, children, footer }) => (
  <div className="page py-16 sm:py-24">
    <div className="mx-auto max-w-md">
      <h1 className="page-title">{title}</h1>
      <p className="mt-3 text-lg text-steel">{intro}</p>
      {error && (
        <p role="alert" className="mt-6 rounded-md border border-alert/30 bg-alert/5 px-4 py-3 text-sm text-alert">
          {error}
        </p>
      )}
      <div className="mt-8">{children}</div>
      {footer && <div className="mt-8 border-t border-rule pt-6 text-steel">{footer}</div>}
    </div>
  </div>
);

export default AuthLayout;

import React from "react";

/**
 * AuthLayout centers its children in a card with a modern look.
 */
export const AuthLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
    <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8" style={{background: 'rgba(255,255,255,0.85)', boxShadow: '0 8px 32px 0 rgba(31,38,135,0.10)', border: '1px solid rgba(255,255,255,0.18)'}}>
      {children}
    </div>
  </div>
);

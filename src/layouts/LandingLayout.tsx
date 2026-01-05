import React from "react";

/**
 * LandingLayout with full-page gradient background.
 */
export const LandingLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
    {children}
  </div>
);

import React from "react";
import { Sidebar } from "../components/Sidebar";

/**
 * DashboardLayout with sidebar and main content area.
 */
export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex bg-gradient-to-br from-gray-100 via-blue-50 to-purple-50">
    <Sidebar />
    <main className="flex-1 p-6 md:p-10" style={{background: 'rgba(255,255,255,0.85)', borderRadius: '1rem', boxShadow: '0 8px 32px 0 rgba(31,38,135,0.10)', border: '1px solid rgba(255,255,255,0.18)'}}>
      {children}
    </main>
  </div>
);

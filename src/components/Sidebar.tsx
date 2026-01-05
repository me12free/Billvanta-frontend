import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/invoices", label: "Invoices" },
  { to: "/clients", label: "Clients" },
  { to: "/users", label: "Users" },
];

export const Sidebar: React.FC = () => (
  <aside className="w-64 bg-white shadow-lg h-screen p-6 hidden md:flex flex-col gap-6">
    <div className="text-2xl font-bold text-blue-600 mb-8">Billvanta</div>
    <nav className="flex flex-col gap-4">
      {links.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `text-lg font-medium px-3 py-2 rounded-lg transition-colors ${
              isActive ? "bg-blue-100 text-blue-700" : "text-gray-700 hover:bg-blue-50"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

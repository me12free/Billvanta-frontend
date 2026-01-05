import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  return (
    <nav className="w-full bg-white/80 backdrop-blur-lg shadow-md py-4 px-6 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-700">Billvanta</Link>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link to="/dashboard" className="text-blue-600 font-semibold hover:underline">Dashboard</Link>
            <Link to="/clients" className="text-blue-600 font-semibold hover:underline">Clients</Link>
            <Link to="/invoices" className="text-blue-600 font-semibold hover:underline">Invoices</Link>
            <Link to="/tenants" className="text-blue-600 font-semibold hover:underline">Tenants</Link>
            <Link to="/profile" className="text-blue-600 font-semibold hover:underline">Profile</Link>
            <button onClick={logout} className="ml-2 px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-blue-600 font-semibold hover:underline">Login</Link>
            <Link to="/register" className="text-blue-600 font-semibold hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

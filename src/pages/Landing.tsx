



import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-800 via-indigo-800 to-purple-800 flex items-center justify-center px-4">
      <div className="max-w-3xl w-full text-center bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-10 border border-white/20 animate-fade-in">
        <div className="flex justify-center mb-6">
          <img
            src="/vite.svg"
            alt="Billvanta Logo"
            className="h-16 w-16 drop-shadow-lg animate-bounce"
          />
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 drop-shadow-lg">
          Billvanta
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 font-medium">
          The modern SaaS platform for billing, invoicing, and client management.<br />
          <span className="text-indigo-200">Multi-tenant, secure, and built for teams that want to scale and monetize.</span>
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8 w-full max-w-md mx-auto">
          <button
            onClick={() => navigate('/register')}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition text-lg w-full sm:w-auto"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/login')}
            className="px-8 py-3 border-2 border-white text-white rounded-xl hover:bg-white hover:text-blue-700 transition text-lg w-full sm:w-auto"
          >
            Login
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-white/20 rounded-xl p-6 text-white shadow-lg hover:bg-white/30 transition"
              style={{ backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <h3 className="text-lg font-bold mb-2 flex items-center justify-center gap-2">
                Invoices
              </h3>
              <p>Send, track, and manage invoices with ease.</p>
            </div>
            <div className="bg-white/20 rounded-xl p-6 text-white shadow-lg hover:bg-white/30 transition"
              style={{ backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <h3 className="text-lg font-bold mb-2 flex items-center justify-center gap-2">
                Clients
              </h3>
              <p>Organize and manage all your clients in one place.</p>
            </div>
            <div className="bg-white/20 rounded-xl p-6 text-white shadow-lg hover:bg-white/30 transition"
              style={{ backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <h3 className="text-lg font-bold mb-2 flex items-center justify-center gap-2">
                Team & Users
              </h3>
              <p>Invite your team, manage roles, and collaborate securely.</p>
            </div>
        </div>
        <div className="mt-10 text-white/80 text-sm">
          &copy; {new Date().getFullYear()} Billvanta. All rights reserved.
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car, LogOut, ShieldCheck, CalendarCheck } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  
  // Safe-aaga user object-ai parse seivadharkana vazhi
  let user = {};
  try {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("Error parsing user from localStorage", error);
  }

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/70 border-b border-slate-800/80 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 text-2xl font-black tracking-wider text-white">
          <div className="p-2.5 bg-gradient-to-tr from-brand-600 to-cyan-400 rounded-xl shadow-lg shadow-brand-500/20">
            <Car className="w-6 h-6 text-white" />
          </div>
          <span>DRIVE<span className="text-brand-500">X</span></span>
        </Link>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <Link to="/vehicles" className="text-slate-300 hover:text-brand-500 transition-colors font-medium">
            Browse Fleet
          </Link>

          {token ? (
            <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
              
              {/* Role exact-aaga 'admin' enru irundhal mattume katum */}
              {user && user.role === 'admin' && (
                <Link to="/admin" className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-lg text-sm font-semibold">
                  <ShieldCheck className="w-4 h-4" /> Admin
                </Link>
              )}
              
              <Link to="/my-bookings" className="flex items-center gap-1.5 text-slate-300 hover:text-brand-500 text-sm font-medium">
                <CalendarCheck className="w-4 h-4" /> My Bookings
              </Link>

              <button 
                onClick={handleLogout}
                className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3 border-l border-slate-800 pl-6">
              <Link to="/login" className="px-4 py-2 text-slate-300 hover:text-white font-medium text-sm">
                Sign In
              </Link>
              <Link to="/register" className="px-5 py-2.5 bg-gradient-to-r from-brand-500 to-cyan-500 hover:opacity-95 text-white font-semibold text-sm rounded-xl shadow-lg shadow-brand-500/25 transition-all">
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
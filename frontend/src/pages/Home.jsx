import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, Zap, Headphones } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-600/10 via-transparent to-transparent -z-10" />
        <div className="max-w-7xl mx-auto px-6 text-center">
          
          <span className="px-4 py-1.5 bg-brand-500/10 border border-brand-500/20 text-brand-500 rounded-full text-xs font-semibold tracking-wider uppercase mb-6 inline-block">
            Premium Car Rentals
          </span>

          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6 leading-tight">
            Drive the Future of <br />
            <span className="bg-gradient-to-r from-brand-500 via-cyan-400 to-indigo-500 bg-clip-text text-transparent">
              Luxury & Mobility
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg mb-10">
            Choose from hundreds of premium vehicles with instant booking, zero paperwork hassle, and 24/7 premium customer care.
          </p>

          <div className="flex justify-center gap-4">
            <Link to="/vehicles" className="px-8 py-4 bg-gradient-to-r from-brand-600 to-cyan-500 hover:opacity-95 text-white font-bold rounded-2xl shadow-xl shadow-brand-500/20 flex items-center gap-2 transition-all">
              <Search className="w-5 h-5" /> Explore All Cars
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 flex items-start gap-4">
          <div className="p-3 bg-brand-500/10 text-brand-500 rounded-xl">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">Instant Confirmation</h3>
            <p className="text-slate-400 text-sm mt-1">Book your vehicle in under 60 seconds with real-time availability checking.</p>
          </div>
        </div>

        <div className="glass-panel p-6 flex items-start gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">Verified Fleet</h3>
            <p className="text-slate-400 text-sm mt-1">Every vehicle undergoes a 50-point inspection before every single handover.</p>
          </div>
        </div>

        <div className="glass-panel p-6 flex items-start gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <Headphones className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-white text-lg">24/7 Roadside Assist</h3>
            <p className="text-slate-400 text-sm mt-1">Drive stress-free with our nationwide instant roadside emergency team.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
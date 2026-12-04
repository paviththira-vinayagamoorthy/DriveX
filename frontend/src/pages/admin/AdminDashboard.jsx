import React, { useState, useEffect } from 'react';
import { Car, Users, Calendar, DollarSign, PlusCircle, Wrench, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import API from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    total_vehicles: 0,
    available_vehicles: 0,
    rented_vehicles: 0,
    total_bookings: 0,
    pending_bookings: 0,
    total_revenue: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        const response = await API.get('/dashboard/admin');
        setStats({
          ...response.data.statistics,
          total_revenue: response.data.statistics.total_revenue ?? 0,
        });
      } catch (err) {
        console.error('Failed to load stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  if (loading) return <div className="p-10 text-center text-slate-400">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Admin Control Center</h1>
          <p className="text-sm text-slate-400 mt-1">Manage fleet, customers, and reservation status</p>
        </div>
        <div className="flex gap-3">
          <Link 
            to="/admin/add-vehicle" 
            className="px-4 py-2.5 bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-semibold text-sm rounded-xl flex items-center gap-2 shadow-lg shadow-brand-500/20 hover:opacity-95 transition-all"
          >
            <PlusCircle className="w-4 h-4" /> Add New Vehicle
          </Link>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="p-3 bg-brand-500/10 text-brand-500 rounded-xl">
            <Car className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Fleet</p>
            <h3 className="text-2xl font-black text-white">{stats.total_vehicles}</h3>
            <span className="text-[11px] text-emerald-400">{stats.available_vehicles} Available</span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Bookings</p>
            <h3 className="text-2xl font-black text-white">{stats.total_bookings}</h3>
            <span className="text-[11px] text-amber-400">{stats.pending_bookings} Pending Approval</span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">On Rent</p>
            <h3 className="text-2xl font-black text-white">{stats.rented_vehicles}</h3>
            <span className="text-[11px] text-slate-400">Currently active rentals</span>
          </div>
        </div>

        <div className="glass-panel p-5 flex items-center gap-4">
          <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase">Revenue</p>
            <h3 className="text-2xl font-black text-white">${stats.total_revenue}</h3>
            <span className="text-[11px] text-slate-400">Total earnings</span>
          </div>
        </div>
      </div>

      {/* Admin Quick Action Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link to="/admin/vehicles" className="glass-panel p-6 hover:border-brand-500/50 transition-all group">
          <div className="flex justify-between items-start mb-3">
            <div className="p-3 bg-slate-800 rounded-xl text-brand-500 group-hover:bg-brand-500 group-hover:text-white transition-colors">
              <Car className="w-6 h-6" />
            </div>
            <span className="text-xs text-brand-500 font-semibold group-hover:underline">Manage &rarr;</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Vehicle Fleet Management</h3>
          <p className="text-xs text-slate-400">Add, edit pricing, change operational status, or schedule maintenance.</p>
        </Link>

        <Link to="/admin/bookings" className="glass-panel p-6 hover:border-brand-500/50 transition-all group">
          <div className="flex justify-between items-start mb-3">
            <div className="p-3 bg-slate-800 rounded-xl text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="text-xs text-amber-400 font-semibold group-hover:underline">Manage &rarr;</span>
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Booking Reservations</h3>
          <p className="text-xs text-slate-400">Review pending requests, confirm rentals, and manage return status.</p>
        </Link>
      </div>
    </div>
  );
}
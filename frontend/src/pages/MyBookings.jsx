import React, { useState, useEffect } from 'react';
import { Calendar, Clock, DollarSign, Car } from 'lucide-react';
import API from '../services/api';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await API.get('/bookings/my-bookings');
        setBookings(response.data);
      } catch (err) {
        console.error('Failed to load bookings', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  if (loading) return <div className="p-10 text-center text-slate-400">Loading your rentals...</div>;

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-black text-white mb-2">My Bookings</h1>
      <p className="text-sm text-slate-400 mb-8">Manage and track your vehicle rental reservations</p>

      {bookings.length === 0 ? (
        <div className="glass-panel p-12 text-center">
          <Car className="w-12 h-12 text-slate-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-white">No Bookings Yet</h3>
          <p className="text-sm text-slate-400 mt-1">You haven't reserved any vehicles yet.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.id} className="glass-panel p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <span className="px-2.5 py-0.5 bg-brand-500/10 text-brand-400 border border-brand-500/20 rounded-md text-xs font-semibold">
                  Booking #{booking.id}
                </span>
                <h3 className="text-lg font-bold text-white">{booking.vehicle?.name || `Vehicle ID: ${booking.vehicle_id}`}</h3>
                <div className="flex gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-500" /> {booking.start_date} to {booking.end_date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-500" /> {booking.total_days} Days</span>
                </div>
              </div>

              <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto border-t sm:border-0 border-slate-800 pt-3 sm:pt-0">
                <span className="text-xl font-bold text-white">${booking.total_amount}</span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                  booking.status === 'Confirmed' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  booking.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-slate-800 text-slate-400'
                }`}>
                  {booking.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
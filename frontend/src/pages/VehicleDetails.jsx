import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Users, Fuel, Gauge, DollarSign, ArrowLeft, CheckCircle2 } from 'lucide-react';
import API from '../services/api';

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingDates, setBookingDates] = useState({ start_date: '', end_date: '' });
  const [error, setError] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    const fetchVehicle = async () => {
      try {
        const response = await API.get(`/vehicles/${id}`);
        setVehicle(response.data);
      } catch (err) {
        setError('Vehicle details not found');
      } finally {
        setLoading(false);
      }
    };
    fetchVehicle();
  }, [id]);

  // Calculate total price dynamically
  const calculateTotal = () => {
    if (!bookingDates.start_date || !bookingDates.end_date) return 0;
    const start = new Date(bookingDates.start_date);
    const end = new Date(bookingDates.end_date);
    const diffTime = end - start;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * vehicle.price_per_day : 0;
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError('');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!user.id) {
      navigate('/login');
      return;
    }

    try {
      await API.post('/bookings', {
        vehicle_id: parseInt(id),
        start_date: bookingDates.start_date,
        end_date: bookingDates.end_date
      });
      setBookingSuccess(true);
      setTimeout(() => navigate('/my-bookings'), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to create booking.');
    }
  };

  if (loading) return <div className="p-10 text-center text-slate-400">Loading details...</div>;
  if (!vehicle) return <div className="p-10 text-center text-rose-400">{error}</div>;

  const totalAmount = calculateTotal();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-2 text-slate-400 hover:text-white mb-6 text-sm font-medium transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Vehicles
      </button>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Vehicle Image & Info */}
        <div className="space-y-6">
          <div className="glass-panel overflow-hidden h-80 relative">
            <img 
              src={vehicle.image_url || "https://images.unsplash.com/photo-1503376780353-7e6692767b70"} 
              alt={vehicle.name} 
              className="w-full h-full object-cover"
            />
            <span className="absolute top-4 right-4 px-3 py-1 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-semibold">
              {vehicle.status}
            </span>
          </div>

          <div>
            <h1 className="text-3xl font-black text-white">{vehicle.name}</h1>
            <p className="text-slate-400 text-sm mt-1">{vehicle.brand} • {vehicle.model} ({vehicle.year})</p>
          </div>

          <div className="grid grid-cols-3 gap-4 py-4 border-y border-slate-800 text-sm">
            <div className="flex items-center gap-2 text-slate-300">
              <Users className="w-5 h-5 text-brand-500" />
              <span>{vehicle.seats} Seats</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Fuel className="w-5 h-5 text-brand-500" />
              <span>{vehicle.fuel_type}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Gauge className="w-5 h-5 text-brand-500" />
              <span>{vehicle.transmission}</span>
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div className="glass-panel p-6 h-fit space-y-6">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <span className="text-2xl font-black text-white">${vehicle.price_per_day}</span>
              <span className="text-xs text-slate-400"> / day</span>
            </div>
            <span className="text-xs text-slate-500">Reg: {vehicle.registration_number}</span>
          </div>

          {bookingSuccess ? (
            <div className="p-6 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Booking Confirmed!</h3>
              <p className="text-xs text-slate-400">Redirecting to your bookings page...</p>
            </div>
          ) : (
            <form onSubmit={handleBooking} className="space-y-4">
              {error && <div className="p-3 bg-rose-500/10 text-rose-400 text-xs rounded-xl">{error}</div>}

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Start Date</label>
                <input 
                  type="date" 
                  required
                  onChange={(e) => setBookingDates({ ...bookingDates, start_date: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">End Date</label>
                <input 
                  type="date" 
                  required
                  onChange={(e) => setBookingDates({ ...bookingDates, end_date: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
                />
              </div>

              {totalAmount > 0 && (
                <div className="p-4 bg-slate-950/80 rounded-xl border border-slate-800 flex justify-between items-center">
                  <span className="text-xs text-slate-400 uppercase font-semibold">Total Cost</span>
                  <span className="text-xl font-bold text-brand-500">${totalAmount}</span>
                </div>
              )}

              <button 
                type="submit" 
                className="w-full py-3 bg-gradient-to-r from-brand-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg hover:opacity-95 transition-all text-sm"
              >
                Book Vehicle Now
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
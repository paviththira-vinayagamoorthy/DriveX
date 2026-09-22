import React from 'react';
import { Users, Fuel, Gauge, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function VehicleCard({ vehicle }) {
  return (
    <div className="glass-panel overflow-hidden group hover:border-brand-500/50 transition-all duration-300 hover:-translate-y-1">
      {/* Vehicle Image with Overlay Badge */}
      <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
        <img 
          src={vehicle.image_url || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800"} 
          alt={vehicle.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 px-3 py-1 bg-slate-950/80 backdrop-blur-md rounded-full border border-slate-700/50 text-xs font-semibold text-brand-500">
          {vehicle.category}
        </div>
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-brand-500 transition-colors">
              {vehicle.name}
            </h3>
            <p className="text-xs text-slate-400">{vehicle.brand} • {vehicle.year}</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-black text-white">${vehicle.price_per_day}</span>
            <span className="text-xs text-slate-400">/day</span>
          </div>
        </div>

        {/* Specs Grid */}
        <div className="grid grid-cols-3 gap-2 my-4 py-3 border-y border-slate-800/80 text-slate-300 text-xs">
          <div className="flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-brand-500" />
            <span>{vehicle.seats} Seats</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-brand-500" />
            <span>{vehicle.fuel_type}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-brand-500" />
            <span>{vehicle.transmission}</span>
          </div>
        </div>

        {/* Action Button */}
        <Link 
          to={`/vehicles/${vehicle.id}`}
          className="w-full mt-2 py-2.5 bg-slate-800 hover:bg-brand-600 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-colors group/btn"
        >
          <span>Rent Now</span>
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
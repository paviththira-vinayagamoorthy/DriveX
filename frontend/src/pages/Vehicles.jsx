import React, { useState, useEffect } from 'react';
import { Search, Filter, RefreshCw, Car } from 'lucide-react';
import API from '../services/api';
import VehicleCard from '../components/VehicleCard';

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    brand: '',
    category: '',
    transmission: '',
    fuel_type: '',
    max_price: ''
  });

  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.brand) params.append('brand', filters.brand);
      if (filters.category) params.append('category', filters.category);
      if (filters.transmission) params.append('transmission', filters.transmission);
      if (filters.fuel_type) params.append('fuel_type', filters.fuel_type);
      if (filters.max_price) params.append('max_price', filters.max_price);

      const response = await API.get(`/vehicles?${params.toString()}`);
      setVehicles(response.data);
    } catch (err) {
      console.error('Failed to fetch vehicles', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [filters]);

  const handleReset = () => {
    setFilters({
      brand: '',
      category: '',
      transmission: '',
      fuel_type: '',
      max_price: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Filter Sidebar */}
        <div className="w-full md:w-72 shrink-0">
          <div className="glass-panel p-6 sticky top-28 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2 text-white font-bold text-lg">
                <Filter className="w-5 h-5 text-brand-500" />
                <span>Filters</span>
              </div>
              <button 
                onClick={handleReset}
                className="text-xs text-slate-400 hover:text-brand-500 flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            {/* Brand Search Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Search Brand</label>
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input 
                  type="text"
                  value={filters.brand}
                  onChange={(e) => setFilters({ ...filters, brand: e.target.value })}
                  placeholder="e.g. BMW, Tesla"
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-brand-500 transition-colors"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Category</label>
              <select 
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option value="">All Categories</option>
                <option value="Sedan">Sedan</option>
                <option value="SUV">SUV</option>
                <option value="Hatchback">Hatchback</option>
                <option value="Luxury">Luxury</option>
                <option value="Electric">Electric</option>
              </select>
            </div>

            {/* Transmission Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Transmission</label>
              <select 
                value={filters.transmission}
                onChange={(e) => setFilters({ ...filters, transmission: e.target.value })}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option value="">Any Transmission</option>
                <option value="Automatic">Automatic</option>
                <option value="Manual">Manual</option>
              </select>
            </div>

            {/* Fuel Type Filter */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">Fuel Type</label>
              <select 
                value={filters.fuel_type}
                onChange={(e) => setFilters({ ...filters, fuel_type: e.target.value })}
                className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500 transition-colors"
              >
                <option value="">Any Fuel Type</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Electric</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>

            {/* Max Price Range Filter */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Max Price / Day</label>
                <span className="text-xs font-bold text-brand-500">${filters.max_price || 500}</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="500" 
                step="10"
                value={filters.max_price || 500}
                onChange={(e) => setFilters({ ...filters, max_price: e.target.value })}
                className="w-full accent-brand-500 bg-slate-800 h-1.5 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Vehicles Grid Area */}
        <div className="flex-1">
          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="glass-panel h-80 animate-pulse bg-slate-900/40" />
              ))}
            </div>
          ) : vehicles.length === 0 ? (
            <div className="glass-panel p-12 text-center my-8">
              <div className="inline-flex p-4 bg-slate-800/50 rounded-2xl mb-4 text-slate-500">
                <Car className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">No Vehicles Found</h3>
              <p className="text-sm text-slate-400 max-w-sm mx-auto mb-6">
                We couldn't find any vehicles matching your current filter criteria.
              </p>
              <button 
                onClick={handleReset}
                className="px-5 py-2.5 bg-brand-600 text-white font-medium text-sm rounded-xl hover:bg-brand-500 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map((vehicle) => (
                <VehicleCard key={vehicle.id} vehicle={vehicle} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
import React, { useState } from 'react';
import API from '../../services/api';

const AddVehicle = () => {
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    model: '',
    manufacturing_year: new Date().getFullYear(),
    registration_number: '',
    category: 'Sedan',
    transmission: 'Automatic',
    fuel_type: 'Petrol',
    seats: 5,
    price_per_day: '',
    image_url: '',
    mileage: 0,
    color: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await API.post('/vehicles/', {
        ...formData,
        manufacturing_year: Number(formData.manufacturing_year),
        seats: Number(formData.seats),
        price_per_day: Number(formData.price_per_day),
        mileage: Number(formData.mileage),
      });
      window.location.assign('/admin');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add vehicle');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
      <h2>Add New Vehicle</h2>
      <form onSubmit={handleSubmit}>
        {error && <div style={{ color: '#fb7185', marginBottom: '15px' }}>{error}</div>}
        <div style={{ marginBottom: '15px' }}>
          <label>Vehicle Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Brand: </label>
          <input
            type="text"
            name="brand"
            value={formData.brand}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Model: </label>
          <input type="text" name="model" value={formData.model} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Registration Number: </label>
          <input type="text" name="registration_number" value={formData.registration_number} onChange={handleChange} required style={{ width: '100%', padding: '8px', marginTop: '5px' }} />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Category: </label>
          <select name="category" value={formData.category} onChange={handleChange} style={{ width: '100%', padding: '8px', marginTop: '5px' }}>
            <option>Sedan</option><option>SUV</option><option>Hatchback</option><option>Luxury</option><option>Electric</option>
          </select>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Price Per Day: </label>
          <input
            type="number"
            name="price_per_day"
            value={formData.price_per_day}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button type="submit" disabled={loading} style={{ padding: '10px 20px', cursor: 'pointer' }}>
          {loading ? 'Saving...' : 'Add Vehicle'}
        </button>
      </form>
    </div>
  );
};

export default AddVehicle;
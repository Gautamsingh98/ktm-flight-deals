
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaGlobe,
  FaSave
} from 'react-icons/fa';

import API from '../../api/axios';

function AddDestination() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    city: '',
    country: '',
    airportCode: '',
    description: '',
    image: '',
    status: 'Active'
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === 'airportCode'
        ? value.toUpperCase()
        : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError('');

      await API.post('/destinations', formData);

      alert('Destination saved successfully!');
      navigate('/admin/destinations');

    } catch (err) {
      console.error('Error saving destination:', err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        'Unable to save destination. Please check the backend.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-950 text-white px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <FaGlobe className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">

        {/* Navigation */}
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Dashboard
        </Link>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Add New Destination
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Enter the destination details for your flight offers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Destination Information */}
            <section>
              <h3 className="text-lg font-bold text-slate-800 mb-5">
                Destination Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    City Name
                  </label>

                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Bangkok"
                    required
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Country Name
                  </label>

                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    placeholder="e.g. Thailand"
                    required
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Airport Code
                  </label>

                  <input
                    type="text"
                    name="airportCode"
                    value={formData.airportCode}
                    onChange={handleChange}
                    placeholder="e.g. BKK"
                    maxLength={3}
                    minLength={3}
                    required
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 uppercase outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Destination Image URL
                  </label>

                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="https://example.com/image.jpg"
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Enter destination description..."
                    className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

              </div>
            </section>

            {/* Status */}
            <section>
              <h3 className="text-lg font-bold text-slate-800 mb-5">
                Destination Status
              </h3>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </section>

            {/* Error Message */}
            {error && (
              <p className="bg-red-50 text-red-600 p-4 rounded-lg text-sm">
                {error}
              </p>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 border-t pt-6">

              <Link
                to="/admin/destinations"
                className="text-center border border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-3 rounded-lg font-semibold transition"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                <FaSave />
                {loading ? 'Saving...' : 'Save Destination'}
              </button>

            </div>

          </form>
        </div>
      </main>
    </div>
  );
}

export default AddDestination;

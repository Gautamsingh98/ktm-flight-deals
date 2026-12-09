
import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaGlobe,
  FaSave
} from 'react-icons/fa';
import API from '../../api/axios';

function EditDestination() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    city: '',
    country: '',
    airportCode: '',
    description: '',
    image: '',
    status: 'Active'
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch existing destination
  useEffect(() => {
    const fetchDestination = async () => {
      try {
        const response = await API.get(`/destinations/${id}`);

        const data = response.data.destination || response.data.data || response.data;

        setFormData({
          city: data.city || '',
          country: data.country || '',
          airportCode: data.airportCode || '',
          description: data.description || '',
          image: data.image || '',
          status: data.status || 'Active'
        });
      } catch (error) {
        console.error('Error fetching destination:', error);
        alert('Unable to load destination details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDestination();
  }, [id]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === 'airportCode' ? value.toUpperCase() : value
    });
  };

  // Update destination
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await API.put(`/destinations/${id}`, formData);

      alert('Destination updated successfully!');
      navigate('/admin/destinations');
    } catch (error) {
      console.error('Update error:', error);
      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        'Unable to update destination.'
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <p className="text-slate-600 font-semibold">
          Loading destination details...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      <header className="bg-slate-950 text-white px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <FaGlobe className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">

        <Link
          to="/admin/destinations"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Destinations
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Edit Destination
            </h2>

            <p className="text-slate-500 text-sm mt-2">
              Update destination information.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="block text-sm font-semibold mb-2">
                City Name
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Country Name
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                required
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Airport Code
              </label>
              <input
                type="text"
                name="airportCode"
                value={formData.airportCode}
                onChange={handleChange}
                maxLength={3}
                required
                className="w-full border border-slate-200 rounded-lg px-4 py-3 uppercase outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Destination Image URL
              </label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="Enter image URL"
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Destination Status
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

            <div className="flex flex-col sm:flex-row justify-end gap-3 border-t pt-6">

              <Link
                to="/admin/destinations"
                className="text-center border border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-3 rounded-lg font-semibold transition"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                <FaSave />
                {saving ? 'Updating...' : 'Update Destination'}
              </button>

            </div>

          </form>
        </div>

      </main>
    </div>
  );
}

export default EditDestination;

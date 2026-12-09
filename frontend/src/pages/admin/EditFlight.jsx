
import React, { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  FaArrowLeft,
  FaPlane,
  FaSave
} from 'react-icons/fa';

import API from '../../api/axios';

function EditFlight() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    destination: '',
    country: '',
    airportCode: '',
    airline: '',
    image: '',
    originalPrice: '',
    offerPrice: '',
    discount: '',
    offerStartDate: '',
    offerEndDate: '',
    description: '',
    status: 'Active'
  });

  // Format date for date input
  const formatDate = (value) => {
    if (!value) return '';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '';

    return date.toISOString().slice(0, 10);
  };

  // Fetch selected flight from MongoDB
  useEffect(() => {
    const fetchFlight = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get(`/flights/${id}`);

        const flight =
          response.data.flight ||
          response.data.data ||
          response.data;

        setFormData({
          destination: flight.destination || '',
          country: flight.country || '',
          airportCode: flight.airportCode || '',
          airline: flight.airline || '',
          image: flight.image || '',
          originalPrice: flight.originalPrice ?? '',
          offerPrice: flight.offerPrice ?? '',
          discount: flight.discount ?? '',
          offerStartDate: formatDate(flight.offerStartDate),
          offerEndDate: formatDate(flight.offerEndDate),
          description: flight.description || '',
          status: flight.status || 'Active'
        });

      } catch (err) {
        console.error('Error fetching flight:', err);
        setError(
          err.response?.data?.message ||
          'Unable to load flight information.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFlight();
  }, [id]);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // Update flight in MongoDB
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (Number(formData.offerPrice) > Number(formData.originalPrice)) {
      setError('Offer price cannot be greater than regular price.');
      return;
    }

    if (new Date(formData.offerEndDate) < new Date(formData.offerStartDate)) {
      setError('Offer end date cannot be before the start date.');
      return;
    }

    try {
      setSaving(true);

      const updatedFlight = {
        ...formData,
        originalPrice: Number(formData.originalPrice),
        offerPrice: Number(formData.offerPrice),
        discount: Number(formData.discount),
        airportCode: formData.airportCode.toUpperCase()
      };

      await API.put(`/flights/${id}`, updatedFlight);

      alert('Flight updated successfully!');

      navigate('/admin/flights');

    } catch (err) {
      console.error('Error updating flight:', err);

      setError(
        err.response?.data?.message ||
        'Unable to update flight. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-950 text-white px-6 py-5">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <FaPlane className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">

        {/* Navigation */}
        <Link
          to="/admin/flights"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Manage Flights
        </Link>

        <div className="bg-white rounded-2xl shadow-sm p-6 sm:p-8">

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Edit Flight
            </h2>
            <p className="text-slate-500 text-sm mt-2">
              Update flight information and special offer details.
            </p>
            <p className="text-xs text-slate-400 mt-2">
              Flight ID: {id}
            </p>
          </div>

          {loading ? (
            <p className="text-center py-12 text-slate-500">
              Loading flight information...
            </p>
          ) : error && !formData.destination ? (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg">
              {error}
            </div>
          ) : (

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Flight Information */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-5">
                  Flight Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Origin
                    </label>
                    <input
                      type="text"
                      value="Kathmandu (KTM)"
                      readOnly
                      className="w-full bg-slate-100 border border-slate-200 rounded-lg px-4 py-3 text-slate-600"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Destination City
                    </label>
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Destination Country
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
                      Airline Name
                    </label>
                    <input
                      type="text"
                      name="airline"
                      value={formData.airline}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Flight Image URL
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

                </div>
              </section>

              {/* Pricing */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-5">
                  Pricing & Offers
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Regular Price (NPR)
                    </label>
                    <input
                      type="number"
                      name="originalPrice"
                      value={formData.originalPrice}
                      onChange={handleChange}
                      min="1"
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Offer Price (NPR)
                    </label>
                    <input
                      type="number"
                      name="offerPrice"
                      value={formData.offerPrice}
                      onChange={handleChange}
                      min="1"
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Discount Percentage (%)
                    </label>
                    <input
                      type="number"
                      name="discount"
                      value={formData.discount}
                      onChange={handleChange}
                      min="0"
                      max="100"
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                </div>
              </section>

              {/* Offer Validity */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-5">
                  Offer Validity
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Offer Start Date
                    </label>
                    <input
                      type="date"
                      name="offerStartDate"
                      value={formData.offerStartDate}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Offer End Date
                    </label>
                    <input
                      type="date"
                      name="offerEndDate"
                      value={formData.offerEndDate}
                      onChange={handleChange}
                      required
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                </div>
              </section>

              {/* Additional Details */}
              <section>
                <h3 className="text-lg font-bold text-slate-800 mb-5">
                  Additional Details
                </h3>

                <div className="space-y-5">

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Offer Description
                    </label>
                    <textarea
                      rows={4}
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Enter offer description"
                      className="w-full border border-slate-200 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Flight Status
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

                </div>
              </section>

              {/* Error Message */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row justify-end gap-3 border-t pt-6">

                <Link
                  to="/admin/flights"
                  className="text-center border border-slate-300 text-slate-600 hover:bg-slate-100 px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </Link>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  <FaSave />
                  {saving ? 'Updating...' : 'Update Flight'}
                </button>

              </div>

            </form>
          )}

        </div>
      </main>
    </div>
  );
}

export default EditFlight;

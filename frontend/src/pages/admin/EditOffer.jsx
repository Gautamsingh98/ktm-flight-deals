
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FaArrowLeft,
  FaTag,
  FaSave
} from 'react-icons/fa';

import API from '../../api/axios';

function EditOffer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    discount: '',
    description: '',
    image: '',
    startDate: '',
    endDate: '',
    status: 'Active'
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Format date for date input
  const formatDate = (date) => {
    if (!date) return '';

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return '';

    return [
      parsedDate.getFullYear(),
      String(parsedDate.getMonth() + 1).padStart(2, '0'),
      String(parsedDate.getDate()).padStart(2, '0')
    ].join('-');
  };

  // Fetch existing offer
  useEffect(() => {
    const fetchOffer = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get(`/offers/${id}`);

        const offer = response.data.offer || response.data.data || response.data;

        setFormData({
          title: offer.title || '',
          destination: offer.destination || '',
          discount: offer.discount ?? '',
          description: offer.description || '',
          image: offer.image || '',
          startDate: formatDate(offer.startDate),
          endDate: formatDate(offer.endDate),
          status: offer.status || 'Active'
        });

      } catch (err) {
        console.error('Error fetching offer:', err);
        setError(
          err.response?.data?.message ||
          'Unable to load offer details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOffer();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Update offer
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (Number(formData.discount) < 0 || Number(formData.discount) > 100) {
      setError('Discount must be between 0 and 100.');
      return;
    }

    if (
      formData.startDate &&
      formData.endDate &&
      new Date(formData.endDate) < new Date(formData.startDate)
    ) {
      setError('End date cannot be before start date.');
      return;
    }

    try {
      setSaving(true);

      const offerData = {
        ...formData,
        discount: Number(formData.discount)
      };

      await API.put(`/offers/${id}`, offerData);

      alert('Offer updated successfully!');
      navigate('/admin/offers');

    } catch (err) {
      console.error('Error updating offer:', err);

      setError(
        err.response?.data?.message ||
        'Unable to update offer. Please try again.'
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
          <FaTag className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">

        {/* Back Button */}
        <Link
          to="/admin/offers"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Offers
        </Link>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

          <div className="p-6 md:p-8 border-b border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900">
              Edit Offer
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Update your promotional offer details.
            </p>
          </div>

          {loading ? (
            <div className="p-10 text-center text-slate-500">
              Loading offer details...
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="p-6 md:p-8">

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 p-4 rounded-lg mb-6">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Offer Title */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer Title *
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Destination */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Destination *
                  </label>
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Discount */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Discount Percentage *
                  </label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    required
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Image */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer Image URL
                  </label>
                  <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Start Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer Start Date
                  </label>
                  <input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* End Date */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer End Date
                  </label>
                  <input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer Status
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>

                {/* Description */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Offer Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:border-orange-500 resize-none"
                  />
                </div>

              </div>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  <FaSave />
                  {saving ? 'Updating...' : 'Update Offer'}
                </button>

                <Link
                  to="/admin/offers"
                  className="flex items-center justify-center bg-slate-200 hover:bg-slate-300 text-slate-700 px-6 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </Link>

              </div>

            </form>
          )}

        </div>
      </main>
    </div>
  );
}

export default EditOffer;

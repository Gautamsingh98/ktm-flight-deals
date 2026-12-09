
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaPlus,
  FaEdit,
  FaTrash,
  FaTag,
  FaGlobe,
  FaCalendarAlt,
  FaPercent
} from 'react-icons/fa';

import API from '../../api/axios';

function ManageOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOffers = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/offers');
      const data = response.data;

      setOffers(
        Array.isArray(data)
          ? data
          : data.offers || data.data || []
      );
    } catch (err) {
      console.error('Error fetching offers:', err);
      setError('Unable to load offers. Please check your backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this offer?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/offers/${id}`);

      setOffers((previous) =>
        previous.filter((offer) => offer._id !== id)
      );

      alert('Offer deleted successfully!');
    } catch (err) {
      console.error('Error deleting offer:', err);
      alert('Unable to delete offer. Please try again.');
    }
  };

  const formatDate = (date) => {
    return date ? new Date(date).toLocaleDateString() : '-';
  };

  const getStatusStyle = (status) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-700'
      : 'bg-slate-100 text-slate-600';
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-950 text-white px-4 sm:px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <FaTag className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8">

        {/* Back Button */}
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Manage Offers
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              View and manage all promotional offers.
            </p>
          </div>

          <Link
            to="/admin/add-offer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold transition"
          >
            <FaPlus />
            Add New Offer
          </Link>
        </div>

        {/* Offer Records */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          <div className="p-4 sm:p-6 border-b border-slate-100">
            <h3 className="font-bold text-lg text-slate-900">
              Offer Records
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Offers stored in MongoDB.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-12 text-slate-500">
              Loading offers...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-12 px-4 text-red-500">
              <p>{error}</p>
              <button
                onClick={fetchOffers}
                className="mt-3 text-blue-600 font-semibold hover:underline"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Desktop Table */}
          {!loading && !error && (
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left min-w-[850px]">

                <thead className="bg-slate-50 text-slate-600 text-sm">
                  <tr>
                    <th className="px-6 py-4">Offer Title</th>
                    <th className="px-6 py-4">Destination</th>
                    <th className="px-6 py-4">Discount</th>
                    <th className="px-6 py-4">Start Date</th>
                    <th className="px-6 py-4">End Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">

                  {offers.map((offer) => (
                    <tr key={offer._id} className="hover:bg-slate-50">

                      <td className="px-6 py-4 font-semibold text-slate-800">
                        {offer.title}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {offer.destination}
                      </td>

                      <td className="px-6 py-4 text-sm font-bold text-orange-600">
                        {offer.discount}%
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {formatDate(offer.startDate)}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {formatDate(offer.endDate)}
                      </td>

                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(offer.status)}`}>
                          {offer.status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">

                          <Link
                            to={`/admin/edit-offer/${offer._id}`}
                            title="Edit offer"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <FaEdit />
                          </Link>

                          <button
                            type="button"
                            title="Delete offer"
                            className="text-red-500 hover:text-red-700"
                            onClick={() => handleDelete(offer._id)}
                          >
                            <FaTrash />
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))}

                  {offers.length === 0 && (
                    <tr>
                      <td colSpan="7" className="text-center py-10 text-slate-500">
                        No offers available.
                      </td>
                    </tr>
                  )}

                </tbody>
              </table>
            </div>
          )}

          {/* Mobile Offer Cards */}
          {!loading && !error && (
            <div className="md:hidden p-4 space-y-4">

              {offers.map((offer) => (
                <div
                  key={offer._id}
                  className="border border-slate-200 rounded-xl p-4 shadow-sm"
                >

                  {/* Offer Title and Status */}
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="bg-orange-100 text-orange-600 p-3 rounded-lg shrink-0">
                        <FaTag className="text-lg" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900 break-words">
                          {offer.title}
                        </h3>
                        <p className="text-sm text-slate-500 mt-1">
                          {offer.destination}
                        </p>
                      </div>
                    </div>

                    <span className={`shrink-0 px-2 py-1 rounded-full text-xs font-semibold ${getStatusStyle(offer.status)}`}>
                      {offer.status}
                    </span>
                  </div>

                  {/* Discount */}
                  <div className="bg-orange-50 rounded-lg p-3 mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-slate-600 text-sm">
                      <FaPercent className="text-orange-500" />
                      Discount
                    </div>

                    <span className="text-xl font-bold text-orange-600">
                      {offer.discount}%
                    </span>
                  </div>

                  {/* Dates */}
                  <div className="grid grid-cols-2 gap-3 mb-4">

                    <div>
                      <p className="text-xs text-slate-500 flex items-center gap-2 mb-1">
                        <FaCalendarAlt />
                        Start Date
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {formatDate(offer.startDate)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500 flex items-center gap-2 mb-1">
                        <FaCalendarAlt />
                        End Date
                      </p>
                      <p className="text-sm font-semibold text-slate-800">
                        {formatDate(offer.endDate)}
                      </p>
                    </div>

                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 border-t border-slate-100 pt-4">

                    <Link
                      to={`/admin/edit-offer/${offer._id}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-semibold transition"
                    >
                      <FaEdit />
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(offer._id)}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 py-2.5 rounded-lg text-sm font-semibold transition"
                    >
                      <FaTrash />
                      Delete
                    </button>

                  </div>

                </div>
              ))}

              {offers.length === 0 && (
                <div className="text-center py-10 text-slate-500">
                  No offers available.
                </div>
              )}

            </div>
          )}

        </div>

      </main>
    </div>
  );
}

export default ManageOffers;

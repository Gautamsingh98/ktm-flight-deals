
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaPlus,
  FaEdit,
  FaTrash,
  FaGlobe
} from 'react-icons/fa';

import API from '../../api/axios';

function ManageDestinations() {
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch destinations from MongoDB
  const fetchDestinations = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/destinations');

      const data = response.data;
      const records = Array.isArray(data)
        ? data
        : data.destinations || data.data || [];

      setDestinations(records);
    } catch (err) {
      console.error('Error fetching destinations:', err);
      setError('Unable to load destinations. Check your backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  // Delete destination from MongoDB
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this destination?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/destinations/${id}`);

      setDestinations((prevDestinations) =>
        prevDestinations.filter(
          (destination) => destination._id !== id
        )
      );

      alert('Destination deleted successfully!');
    } catch (error) {
      console.error('Delete error:', error);
      alert(
        error.response?.data?.message ||
        'Unable to delete destination.'
      );
    }
  };

  // Destination status styling
  const getStatusStyle = (status) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-700'
      : 'bg-red-100 text-red-700';
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <header className="bg-slate-950 text-white px-4 sm:px-6 py-5">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <FaGlobe className="text-orange-500 text-2xl" />
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8">

        {/* Navigation */}
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold transition mb-6"
        >
          <FaArrowLeft />
          Back to Dashboard
        </Link>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Manage Destinations
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Manage the cities and countries available on your website.
            </p>
          </div>

          <Link
            to="/admin/add-destination"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold transition w-full sm:w-auto"
          >
            <FaPlus />
            Add Destination
          </Link>
        </div>

        {/* Destination Records */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          <div className="p-5 sm:p-6 border-b border-slate-100">
            <h3 className="font-bold text-lg text-slate-900">
              Destination Records
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Destinations stored in your database.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-10 text-slate-500">
              Loading destinations...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-10 text-red-500 px-4">
              {error}
              <button
                onClick={fetchDestinations}
                className="block mx-auto mt-3 text-blue-600 font-semibold"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty Records */}
          {!loading && !error && destinations.length === 0 && (
            <div className="text-center py-10 text-slate-500">
              No destination records available.
            </div>
          )}

          {!loading && !error && destinations.length > 0 && (
            <>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">

                  <thead className="bg-slate-50 text-slate-600 text-sm">
                    <tr>
                      <th className="px-6 py-4">City</th>
                      <th className="px-6 py-4">Country</th>
                      <th className="px-6 py-4">Airport Code</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {destinations.map((destination) => (
                      <tr key={destination._id} className="hover:bg-slate-50">

                        <td className="px-6 py-4 font-semibold text-slate-800">
                          {destination.city}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {destination.country}
                        </td>

                        <td className="px-6 py-4">
                          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold">
                            {destination.airportCode}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(destination.status)}`}>
                            {destination.status}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">

                            <Link
                              to={`/admin/edit-destination/${destination._id}`}
                              title="Edit destination"
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <FaEdit />
                            </Link>

                            <button
                              type="button"
                              title="Delete destination"
                              onClick={() => handleDelete(destination._id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <FaTrash />
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))}

                  </tbody>
                </table>
              </div>

              {/* Mobile Destination Cards */}
              <div className="md:hidden p-4 space-y-4">

                {destinations.map((destination) => (
                  <div
                    key={destination._id}
                    className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"
                  >

                    {/* City and Status */}
                    <div className="flex justify-between items-start gap-3 mb-4">

                      <div>
                        <h4 className="font-bold text-slate-900 text-base">
                          {destination.city}
                        </h4>

                        <p className="text-sm text-slate-500 mt-1">
                          {destination.country}
                        </p>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(destination.status)}`}>
                        {destination.status}
                      </span>

                    </div>

                    {/* Airport Information */}
                    <div className="border-t border-slate-100 pt-3">
                      <div className="flex justify-between items-center gap-3">

                        <span className="text-sm text-slate-500">
                          Airport Code
                        </span>

                        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-semibold">
                          {destination.airportCode}
                        </span>

                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 border-t border-slate-100 pt-3 mt-4">

                      <Link
                        to={`/admin/edit-destination/${destination._id}`}
                        className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 py-2.5 rounded-lg font-semibold text-sm transition"
                      >
                        <FaEdit />
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(destination._id)}
                        className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 py-2.5 rounded-lg font-semibold text-sm transition"
                      >
                        <FaTrash />
                        Delete
                      </button>

                    </div>

                  </div>
                ))}

              </div>

            </>
          )}

        </div>

      </main>
    </div>
  );
}

export default ManageDestinations;

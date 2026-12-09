
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowLeft,
  FaPlus,
  FaEdit,
  FaTrash,
  FaPlane
} from 'react-icons/fa';

import API from '../../api/axios';

function ManageFlights() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch flights from MongoDB
  const fetchFlights = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/flights');
      const data = response.data;

      setFlights(
        Array.isArray(data)
          ? data
          : data.flights || data.data || []
      );
    } catch (err) {
      console.error('Error fetching flights:', err);
      setError('Unable to load flights. Please check your backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  // Delete Flight
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this flight?'
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/flights/${id}`);

      setFlights((prevFlights) =>
        prevFlights.filter((flight) => flight._id !== id)
      );

      alert('Flight deleted successfully!');
    } catch (err) {
      console.error('Error deleting flight:', err);
      alert('Unable to delete flight. Please try again.');
    }
  };

  // Flight Status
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
          <FaPlane className="text-orange-500 text-2xl" />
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
              Manage Flights
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              View and manage all your flight offers.
            </p>
          </div>

          <Link
            to="/admin/add-flight"
            className="inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg font-semibold transition w-full sm:w-auto"
          >
            <FaPlus />
            Add New Flight
          </Link>
        </div>

        {/* Flight Records */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          <div className="p-5 sm:p-6 border-b border-slate-100">
            <h3 className="font-bold text-lg text-slate-900">
              Flight Records
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Flight records stored in MongoDB.
            </p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="text-center py-10 text-slate-500">
              Loading flights...
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="text-center py-10 text-red-500 px-4">
              {error}
              <button
                onClick={fetchFlights}
                className="block mx-auto mt-3 text-blue-600 font-semibold"
              >
                Try Again
              </button>
            </div>
          )}

          {/* No Records */}
          {!loading && !error && flights.length === 0 && (
            <div className="text-center py-10 text-slate-500">
              No flight records available.
            </div>
          )}

          {!loading && !error && flights.length > 0 && (
            <>

              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">

                  <thead className="bg-slate-50 text-slate-600 text-sm">
                    <tr>
                      <th className="px-6 py-4">Destination</th>
                      <th className="px-6 py-4">Airline</th>
                      <th className="px-6 py-4">Regular Price</th>
                      <th className="px-6 py-4">Offer Price</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {flights.map((flight) => (
                      <tr key={flight._id} className="hover:bg-slate-50">

                        <td className="px-6 py-4">
                          <p className="font-semibold text-slate-800">
                            {flight.destination}, {flight.country}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {flight.airportCode}
                          </p>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {flight.airline}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500 line-through">
                          NPR {Number(flight.originalPrice || 0).toLocaleString()}
                        </td>

                        <td className="px-6 py-4 text-sm font-bold text-orange-600">
                          NPR {Number(flight.offerPrice || 0).toLocaleString()}
                        </td>

                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(flight.status)}`}>
                            {flight.status}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">

                            <Link
                              to={`/admin/edit-flight/${flight._id}`}
                              title="Edit flight"
                              className="text-blue-600 hover:text-blue-800"
                            >
                              <FaEdit />
                            </Link>

                            <button
                              type="button"
                              title="Delete flight"
                              className="text-red-500 hover:text-red-700"
                              onClick={() => handleDelete(flight._id)}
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

              {/* Mobile Flight Cards */}
              <div className="md:hidden p-4 space-y-4">

                {flights.map((flight) => (
                  <div
                    key={flight._id}
                    className="border border-slate-200 rounded-xl p-4 bg-white shadow-sm"
                  >

                    {/* Destination and Status */}
                    <div className="flex justify-between items-start gap-3 mb-4">

                      <div>
                        <h4 className="font-bold text-slate-900 text-base">
                          {flight.destination}, {flight.country}
                        </h4>

                        <p className="text-xs text-slate-400 mt-1">
                          Airport: {flight.airportCode}
                        </p>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusStyle(flight.status)}`}>
                        {flight.status}
                      </span>

                    </div>

                    <div className="border-t border-slate-100 pt-3 space-y-3">

                      <div className="flex justify-between gap-3">
                        <span className="text-sm text-slate-500">
                          Airline
                        </span>
                        <span className="text-sm font-semibold text-slate-800 text-right">
                          {flight.airline}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-sm text-slate-500">
                          Regular Price
                        </span>
                        <span className="text-sm text-slate-500 line-through">
                          NPR {Number(flight.originalPrice || 0).toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between gap-3">
                        <span className="text-sm text-slate-500">
                          Offer Price
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          NPR {Number(flight.offerPrice || 0).toLocaleString()}
                        </span>
                      </div>

                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 border-t border-slate-100 pt-3 mt-4">

                      <Link
                        to={`/admin/edit-flight/${flight._id}`}
                        className="flex-1 flex items-center justify-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 py-2.5 rounded-lg font-semibold text-sm transition"
                      >
                        <FaEdit />
                        Edit
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDelete(flight._id)}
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

export default ManageFlights;

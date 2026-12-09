
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../api/axios';

import {
  FaPlane,
  FaGlobe,
  FaTags,
  FaPlus,
  FaSignOutAlt,
  FaTachometerAlt,
  FaList,
  FaArrowRight,
  FaBars,
  FaTimes
} from 'react-icons/fa';

function AdminDashboard() {
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const [stats, setStats] = useState({
    totalFlights: 0,
    totalDestinations: 0,
    activeOffers: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const adminInfo = JSON.parse(
    localStorage.getItem('adminInfo') || '{}'
  );

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/admin/stats');
        setStats(response.data);
      } catch (err) {
        console.error('Failed to fetch dashboard statistics:', err);
        setError('Unable to load dashboard statistics.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const dashboardStats = [
    {
      title: 'Total Flights',
      value: stats.totalFlights,
      icon: <FaPlane />,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Destinations',
      value: stats.totalDestinations,
      icon: <FaGlobe />,
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Active Offers',
      value: String(stats.activeOffers).padStart(2, '0'),
      icon: <FaTags />,
      color: 'bg-orange-100 text-orange-600'
    }
  ];

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminInfo');
    localStorage.removeItem('token');

    navigate('/admin/login', { replace: true });
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const sidebarLinks = (
    <>
      <Link
        to="/admin/dashboard"
        onClick={closeMenu}
        className="flex items-center gap-3 bg-orange-500 text-white px-4 py-3 rounded-lg"
      >
        <FaTachometerAlt />
        Dashboard
      </Link>

      <Link
        to="/admin/flights"
        onClick={closeMenu}
        className="flex items-center gap-3 text-slate-300 hover:bg-slate-800 px-4 py-3 rounded-lg transition"
      >
        <FaPlane />
        Manage Flights
      </Link>

      <Link
        to="/admin/destinations"
        onClick={closeMenu}
        className="flex items-center gap-3 text-slate-300 hover:bg-slate-800 px-4 py-3 rounded-lg transition"
      >
        <FaGlobe />
        Destinations
      </Link>

      <Link
        to="/admin/offers"
        onClick={closeMenu}
        className="flex items-center gap-3 text-slate-300 hover:bg-slate-800 px-4 py-3 rounded-lg transition"
      >
        <FaTags />
        Manage Offers
      </Link>
    </>
  );

  const logoutButton = (
    <button
      onClick={handleLogout}
      className="flex items-center justify-center gap-3 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-3 rounded-lg transition duration-300"
    >
      <FaSignOutAlt />
      Logout
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-950 text-white hidden md:flex flex-col">

        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold">
            KTM <span className="text-orange-500">Flight Deals</span>
          </h1>
          <p className="text-xs text-slate-400 mt-2">
            Admin Panel
          </p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {sidebarLinks}
        </nav>

        <div className="p-4 border-t border-slate-800">
          {logoutButton}
        </div>

      </aside>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 md:hidden">

          {/* Background Overlay */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="absolute inset-0 bg-black/60 w-full h-full"
          />

          {/* Mobile Sidebar */}
          <aside className="relative w-72 max-w-[85%] h-full bg-slate-950 text-white flex flex-col shadow-xl">

            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <div>
                <h1 className="text-xl font-bold">
                  KTM <span className="text-orange-500">Flight Deals</span>
                </h1>
                <p className="text-xs text-slate-400 mt-2">
                  Admin Panel
                </p>
              </div>

              <button
                onClick={closeMenu}
                className="text-white text-xl p-2 hover:text-orange-500"
                aria-label="Close menu"
              >
                <FaTimes />
              </button>
            </div>

            <nav className="flex-1 p-4 space-y-2">
              {sidebarLinks}
            </nav>

            <div className="p-4 border-t border-slate-800">
              {logoutButton}
            </div>

          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-w-0">

        {/* Header */}
        <header className="bg-white shadow-sm px-4 sm:px-6 py-5 flex justify-between items-center">

          <div className="flex items-center gap-3">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMenuOpen(true)}
              className="md:hidden text-slate-800 text-xl p-2 rounded-lg hover:bg-slate-100"
              aria-label="Open navigation menu"
            >
              <FaBars />
            </button>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Dashboard Overview
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Welcome to your flight management panel
              </p>
            </div>

          </div>

          {/* Admin Profile */}
          <div className="flex items-center gap-3">

            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-900">
                {adminInfo.name || 'Admin'}
              </p>
              <p className="text-xs text-slate-500">
                Administrator
              </p>
            </div>

            <div className="bg-orange-100 text-orange-600 w-10 h-10 rounded-full flex items-center justify-center font-bold">
              {(adminInfo.name || 'A').charAt(0).toUpperCase()}
            </div>

          </div>

        </header>

        <div className="p-4 sm:p-6">

          {/* Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">

            {dashboardStats.map((stat) => (
              <div
                key={stat.title}
                className="bg-white p-6 rounded-xl shadow-sm flex items-center justify-between"
              >
                <div>
                  <p className="text-sm text-slate-500">
                    {stat.title}
                  </p>

                  <h3 className="text-3xl font-bold text-slate-900 mt-2">
                    {loading ? '...' : stat.value}
                  </h3>
                </div>

                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            ))}

          </div>

          {error && (
            <p className="text-red-600 text-sm mb-6">
              {error}
            </p>
          )}

          {/* Quick Actions */}
          <div className="mb-8">

            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Quick Actions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

              <Link
                to="/admin/add-flight"
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                    <FaPlus className="text-xl" />
                  </div>
                  <FaArrowRight className="text-slate-400 group-hover:text-orange-500 transition" />
                </div>

                <h4 className="font-bold text-slate-900">
                  Add New Flight
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                  Create a new flight offer.
                </p>
              </Link>

              <Link
                to="/admin/flights"
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg">
                    <FaPlane className="text-xl" />
                  </div>
                  <FaArrowRight className="text-slate-400 group-hover:text-orange-500 transition" />
                </div>

                <h4 className="font-bold text-slate-900">
                  Manage Flights
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                  View and manage flight records.
                </p>
              </Link>

              <Link
                to="/admin/destinations"
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-green-100 text-green-600 p-3 rounded-lg">
                    <FaGlobe className="text-xl" />
                  </div>
                  <FaArrowRight className="text-slate-400 group-hover:text-orange-500 transition" />
                </div>

                <h4 className="font-bold text-slate-900">
                  Manage Destinations
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                  Manage available destinations.
                </p>
              </Link>

              <Link
                to="/admin/offers"
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition group"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="bg-orange-100 text-orange-600 p-3 rounded-lg">
                    <FaTags className="text-xl" />
                  </div>
                  <FaArrowRight className="text-slate-400 group-hover:text-orange-500 transition" />
                </div>

                <h4 className="font-bold text-slate-900">
                  Manage Offers
                </h4>

                <p className="text-sm text-slate-500 mt-2">
                  Create and manage special offers.
                </p>
              </Link>

            </div>
          </div>

          {/* Flight Management */}
          <div className="bg-white p-6 rounded-xl shadow-sm">

            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  Flight Management
                </h3>

                <p className="text-sm text-slate-500 mt-1">
                  Manage your available flights and special offers.
                </p>
              </div>

              <Link
                to="/admin/flights"
                className="text-orange-600 hover:text-orange-700 font-semibold text-sm flex items-center gap-2"
              >
                View All Flights
                <FaArrowRight />
              </Link>

            </div>

            <div className="border border-dashed border-slate-300 rounded-xl p-10 text-center">

              <FaList className="text-4xl text-slate-300 mx-auto mb-4" />

              <h4 className="font-semibold text-slate-700">
                Flight records overview
              </h4>

              <p className="text-sm text-slate-500 mt-2">
                Your database flight records will appear here once connected.
              </p>

            </div>

          </div>

        </div>
      </main>
    </div>
  );
}

export default AdminDashboard;

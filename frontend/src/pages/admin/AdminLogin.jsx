
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FaPlaneDeparture,
  FaEnvelope,
  FaLock,
  FaArrowLeft
} from 'react-icons/fa';

import API from '../../api/axios';

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError('');
    setLoading(true);

    try {
      const response = await API.post('/admin/login', {
        email,
        password
      });

      // Save JWT token and admin information
      localStorage.setItem('adminToken', response.data.token);
      localStorage.setItem(
        'adminInfo',
        JSON.stringify(response.data.admin)
      );

      // Open admin dashboard
      navigate('/admin/dashboard');

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Login failed. Please check your connection and try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md">

        {/* Back to Home */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-slate-400 hover:text-orange-500 mb-8 transition"
        >
          <FaArrowLeft />
          Back to Home
        </Link>

        {/* Login Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 sm:p-10">

          {/* Logo */}
          <div className="flex justify-center mb-6">
            <div className="bg-orange-100 p-4 rounded-2xl">
              <FaPlaneDeparture className="text-orange-500 text-3xl" />
            </div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900">
              Admin Login
            </h1>

            <p className="text-slate-500 mt-2 text-sm">
              Sign in to manage your flight offers
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-5">
              {error}
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full border border-slate-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full border border-slate-200 rounded-lg py-3 pl-11 pr-4 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
                />
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-semibold py-3 rounded-lg transition shadow-md"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>

          </form>

          <p className="text-center text-xs text-slate-400 mt-8">
            KTM Flight Deals · Admin Portal
          </p>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;

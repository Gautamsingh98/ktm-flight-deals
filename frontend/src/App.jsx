
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import FlightOffers from './components/FlightOffers';
import Footer from './components/Footer';

import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

import AddFlight from './pages/admin/AddFlight';
import ManageFlights from './pages/admin/ManageFlights';
import ManageDestinations from './pages/admin/ManageDestinations';

import AddDestination from './pages/admin/AddDestination';
import EditFlight from './pages/admin/EditFlight';
import EditDestination from './pages/admin/EditDestination';

// Offer Pages
import ManageOffers from './pages/admin/ManageOffers';
import AddOffer from './pages/admin/AddOffer';
import EditOffer from './pages/admin/EditOffer';
import SpecialOffers from './components/SpecialOffers';

// Protect Admin Pages
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('adminToken');

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Destinations />
      <FlightOffers />
      <SpecialOffers />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Public Website */}
      <Route path="/" element={<Home />} />

      {/* Admin Login - Public */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Pages */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Flight Management */}
      <Route
        path="/admin/add-flight"
        element={<ProtectedRoute><AddFlight /></ProtectedRoute>}
      />

      <Route
        path="/admin/flights"
        element={<ProtectedRoute><ManageFlights /></ProtectedRoute>}
      />

      <Route
        path="/admin/edit-flight/:id"
        element={<ProtectedRoute><EditFlight /></ProtectedRoute>}
      />

      {/* Destination Management */}
      <Route
        path="/admin/destinations"
        element={<ProtectedRoute><ManageDestinations /></ProtectedRoute>}
      />

      <Route
        path="/admin/add-destination"
        element={<ProtectedRoute><AddDestination /></ProtectedRoute>}
      />

      <Route
        path="/admin/edit-destination/:id"
        element={<ProtectedRoute><EditDestination /></ProtectedRoute>}
      />

      {/* Offer Management */}
      <Route
        path="/admin/offers"
        element={<ProtectedRoute><ManageOffers /></ProtectedRoute>}
      />

      <Route
        path="/admin/add-offer"
        element={<ProtectedRoute><AddOffer /></ProtectedRoute>}
      />

      <Route
        path="/admin/edit-offer/:id"
        element={<ProtectedRoute><EditOffer /></ProtectedRoute>}
      />

    </Routes>
  );
}

export default App;

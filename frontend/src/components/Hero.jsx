
import React, { useState } from 'react';
import {
  FaPlane,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSearch
} from 'react-icons/fa';

function Hero() {
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      alert('Please enter your destination.');
      return;
    }

    alert(`Searching flights to ${destination}...`);
  };

  return (
    <section
      id="home"
      className="relative min-h-[620px] flex items-center bg-cover bg-center"
      style={{
        backgroundImage:
          "linear-gradient(rgba(8, 24, 50, 0.75), rgba(8, 24, 50, 0.85)), url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=85')"
      }}
    >
      <div className="max-w-7xl mx-auto w-full px-6 py-20">

        {/* Hero Content */}
        <div className="max-w-3xl text-white">

          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-2 mb-6">
            <FaPlane className="text-orange-400" />
            <span className="text-sm font-medium">
              Your Journey Begins in Kathmandu
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Discover Amazing
            <span className="text-orange-400"> Flight Deals </span>
            from Kathmandu
          </h1>

          <p className="text-lg md:text-xl text-gray-200 leading-relaxed mb-10">
            Explore international destinations and discover exciting
            flight offers at affordable prices.
          </p>

        </div>

        {/* Flight Search Box */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-2xl p-5 md:p-6 max-w-5xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Departure */}
            <div className="border border-gray-200 rounded-xl p-4">
              <label className="block text-sm text-gray-500 mb-2">
                From
              </label>

              <div className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-orange-500 text-xl" />
                <div>
                  <p className="font-bold text-gray-900">
                    Kathmandu
                  </p>
                  <p className="text-xs text-gray-500">
                    Tribhuvan International Airport (KTM)
                  </p>
                </div>
              </div>
            </div>

            {/* Destination */}
            <div className="border border-gray-200 rounded-xl p-4">
              <label className="block text-sm text-gray-500 mb-2">
                Destination
              </label>

              <div className="flex items-center gap-3">
                <FaPlane className="text-orange-500 text-xl" />
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Where do you want to go?"
                  className="w-full outline-none text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Travel Date */}
            <div className="border border-gray-200 rounded-xl p-4">
              <label className="block text-sm text-gray-500 mb-2">
                Travel Date
              </label>

              <div className="flex items-center gap-3">
                <FaCalendarAlt className="text-orange-500 text-xl" />
                <input
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="w-full outline-none text-gray-700"
                />
              </div>
            </div>

          </div>

          {/* Search Button */}
          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl transition duration-300 shadow-lg"
            >
              <FaSearch />
              Search Flights
            </button>
          </div>
        </form>

        {/* Bottom Information */}
        <div className="flex flex-wrap gap-6 mt-8 text-white/80 text-sm">
          <span>✈ International Destinations</span>
          <span>✓ Special Flight Offers</span>
          <span>✓ Affordable Prices</span>
        </div>

      </div>
    </section>
  );
}

export default Hero;

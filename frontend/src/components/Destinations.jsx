
import React, { useState, useEffect } from 'react';
import { FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';

import API from '../api/axios';

function Destinations() {
  const [destinations, setDestinations] = useState([]);
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch destinations and flights from MongoDB
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const [destinationResponse, flightResponse] =
          await Promise.all([
            API.get('/destinations'),
            API.get('/flights')
          ]);

        const destinationData = destinationResponse.data;
        const flightData = flightResponse.data;

        const allDestinations = Array.isArray(destinationData)
          ? destinationData
          : destinationData.destinations || destinationData.data || [];

        const allFlights = Array.isArray(flightData)
          ? flightData
          : flightData.flights || flightData.data || [];

        setDestinations(
          allDestinations.filter(
            (destination) => destination.status === 'Active'
          )
        );

        setFlights(
          allFlights.filter(
            (flight) => flight.status === 'Active'
          )
        );

      } catch (err) {
        console.error('Error fetching destination data:', err);
        setError('Unable to load destinations. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Find starting price using matching airport code
  const getStartingPrice = (destination) => {
    const matchingFlights = flights.filter(
      (flight) =>
        flight.airportCode?.toUpperCase() ===
        destination.airportCode?.toUpperCase()
    );

    if (matchingFlights.length === 0) {
      return 'Contact for price';
    }

    const prices = matchingFlights
      .map((flight) => Number(flight.offerPrice))
      .filter((price) => Number.isFinite(price) && price > 0);

    if (prices.length === 0) {
      return 'Contact for price';
    }

    const lowestPrice = Math.min(...prices);

    return `NPR ${lowestPrice.toLocaleString('en-IN')}`;
  };

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-3">
              Explore The World
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Popular Destinations
            </h2>

            <p className="text-gray-500 mt-3">
              Discover exciting international destinations from Kathmandu.
            </p>
          </div>

          <a
            href="#offers"
            className="mt-5 md:mt-0 flex items-center gap-2 text-orange-500 font-semibold hover:gap-3 transition-all"
          >
            View All Offers <FaArrowRight />
          </a>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 py-10">
            Loading destinations...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {/* Destination Cards */}
        {!loading && !error && destinations.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {destinations.map((destination) => (
              <div
                key={destination._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group"
              >
                <div className="relative h-64 overflow-hidden bg-slate-200">
                  <img
                    src={
                      destination.image ||
                      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=85'
                    }
                    alt={destination.city}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 text-white">
                    <h3 className="text-2xl font-bold">
                      {destination.city}
                    </h3>

                    <p className="flex items-center gap-2 text-sm mt-1">
                      <FaMapMarkerAlt />
                      {destination.country}
                    </p>
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">
                      Starting from
                    </p>

                    <p className="text-xl font-bold text-slate-900">
                      {getStartingPrice(destination)}
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      Airport: {destination.airportCode}
                    </p>
                  </div>

                  <a
                    href="#offers"
                    className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-xl transition"
                    aria-label={`View ${destination.city} offers`}
                  >
                    <FaArrowRight />
                  </a>
                </div>
              </div>
            ))}

          </div>
        )}

        {/* No Destinations */}
        {!loading && !error && destinations.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No active destinations available at the moment.
          </p>
        )}

      </div>
    </section>
  );
}

export default Destinations;

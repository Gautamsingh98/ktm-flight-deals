
import React, { useState, useEffect } from 'react';
import {
  FaPlane,
  FaArrowRight,
  FaClock,
  FaTag
} from 'react-icons/fa';

import API from '../api/axios';

function FlightOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch active flights from MongoDB
  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get('/flights');
        const data = response.data;

        const flights = Array.isArray(data)
          ? data
          : data.flights || data.data || [];

        // Display only active flights
        const activeFlights = flights.filter(
          (flight) => flight.status === 'Active'
        );

        setOffers(activeFlights);
      } catch (err) {
        console.error('Error fetching flight offers:', err);
        setError('Unable to load flight offers. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  // Format prices in NPR
  const formatPrice = (price) => {
    return `NPR ${Number(price || 0).toLocaleString('en-IN')}`;
  };

  return (
    <section id="offers" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-3">
            Limited Time Deals
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Special Flight Offers
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Discover exclusive flight deals from Kathmandu
            to your favourite international destinations.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 py-10">
            Loading flight offers...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {/* Offers Grid */}
        {!loading && !error && offers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {offers.map((offer) => {
              const discount = Number(offer.discount) ||
                (offer.originalPrice > 0
                  ? Math.round(
                      ((offer.originalPrice - offer.offerPrice) /
                        offer.originalPrice) * 100
                    )
                  : 0);

              return (
                <div
                  key={offer._id}
                  className="rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition duration-300"
                >
                  {/* Image */}
                  <div className="relative h-56 bg-slate-200">
                    <img
                      src={
                        offer.image ||
                        'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=85'
                      }
                      alt={offer.destination}
                      className="w-full h-full object-cover"
                    />

                    <span className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                      <FaTag />
                      {discount}% OFF
                    </span>
                  </div>

                  {/* Details */}
                  <div className="p-6">

                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <FaPlane className="text-orange-500" />
                      {offer.airline}
                    </div>

                    <h3 className="text-2xl font-bold text-slate-900">
                      {offer.destination}
                    </h3>

                    <p className="text-gray-500 text-sm mb-5">
                      {offer.country} · KTM to {offer.airportCode}
                    </p>

                    <div className="border-t border-gray-100 pt-5 flex items-end justify-between">
                      <div>
                        <p className="text-gray-400 text-sm line-through">
                          {formatPrice(offer.originalPrice)}
                        </p>

                        <p className="text-2xl font-bold text-orange-500">
                          {formatPrice(offer.offerPrice)}
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                          Indicative price
                        </p>
                      </div>

                      <a
                        href="#contact"
                        className="flex items-center gap-2 bg-slate-900 hover:bg-orange-500 text-white px-4 py-3 rounded-lg font-semibold text-sm transition"
                      >
                        Enquire <FaArrowRight />
                      </a>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}

        {/* No Offers */}
        {!loading && !error && offers.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No active flight offers available at the moment.
          </p>
        )}

        {/* Bottom Note */}
        <div className="mt-10 text-center text-gray-500 text-sm">
          <FaClock className="inline mr-2 text-orange-500" />
          Offers and prices are subject to change.
        </div>

      </div>
    </section>
  );
}

export default FlightOffers;

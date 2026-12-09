
import React, { useState, useEffect } from 'react';
import { FaTags, FaArrowRight, FaCalendarAlt } from 'react-icons/fa';
import API from '../api/axios';

function SpecialOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get('/offers');
        const data = response.data;

        const allOffers = Array.isArray(data)
          ? data
          : data.offers || data.data || [];

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const activeOffers = allOffers.filter((offer) => {
          if (offer.status !== 'Active') return false;

          const start = offer.startDate
            ? new Date(offer.startDate)
            : null;

          const end = offer.endDate
            ? new Date(offer.endDate)
            : null;

          if (start && start > today) return false;
          if (end) {
            end.setHours(23, 59, 59, 999);
            if (end < new Date()) return false;
          }

          return true;
        });

        setOffers(activeOffers);
      } catch (err) {
        console.error('Error fetching special offers:', err);
        setError('Unable to load special offers.');
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  const formatDate = (date) => {
    if (!date) return 'Not specified';

    return new Date(date).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <section id="special-promotions" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-orange-500 font-semibold uppercase tracking-wider text-sm mb-3">
            Exclusive Promotions
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
            Special Travel Deals
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Explore our latest promotional offers and save more
            on your next international journey.
          </p>
        </div>

        {loading && (
          <p className="text-center text-gray-500 py-10">
            Loading special offers...
          </p>
        )}

        {!loading && error && (
          <p className="text-center text-red-500 py-10">
            {error}
          </p>
        )}

        {!loading && !error && offers.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {offers.map((offer) => (
              <div
                key={offer._id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition duration-300"
              >
                <div className="relative h-56 bg-slate-200">
                  <img
                    src={
                      offer.image ||
                      'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=85'
                    }
                    alt={offer.title}
                    className="w-full h-full object-cover"
                  />

                  <span className="absolute top-4 left-4 bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <FaTags />
                    {offer.discount}% OFF
                  </span>
                </div>

                <div className="p-6">

                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {offer.title}
                  </h3>

                  <p className="text-orange-500 font-semibold mb-3">
                    {offer.destination}
                  </p>

                  <p className="text-gray-500 text-sm leading-relaxed mb-5">
                    {offer.description}
                  </p>

                  <div className="border-t border-gray-100 pt-4 mb-5">
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                      <FaCalendarAlt className="text-orange-500" />
                      <span>
                        {formatDate(offer.startDate)} - {formatDate(offer.endDate)}
                      </span>
                    </div>
                  </div>

                  <a
                    href="#contact"
                    className="flex items-center justify-center gap-2 w-full bg-slate-900 hover:bg-orange-500 text-white px-4 py-3 rounded-lg font-semibold transition"
                  >
                    Enquire Now <FaArrowRight />
                  </a>

                </div>
              </div>
            ))}

          </div>
        )}

        {!loading && !error && offers.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No active promotional offers available at the moment.
          </p>
        )}

      </div>
    </section>
  );
}

export default SpecialOffers;

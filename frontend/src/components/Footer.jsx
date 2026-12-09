
import React from 'react';
import {
  FaPlaneDeparture,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaWhatsapp,
  FaArrowRight
} from 'react-icons/fa';

function Footer() {
  return (
    <footer id="contact" className="bg-slate-950 text-white">

      {/* Contact CTA */}
      <div className="bg-orange-500">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready for Your Next Journey?
            </h2>
            <p className="text-orange-100 mt-2">
              Discover exciting international flight deals from Kathmandu.
            </p>
          </div>

          <a
            href="mailto:your-email@example.com"
            className="bg-white text-slate-900 px-6 py-3 rounded-lg font-bold hover:bg-slate-100 transition flex items-center gap-2"
          >
            Contact Us <FaArrowRight />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <FaPlaneDeparture className="text-orange-500 text-3xl" />
              <h3 className="text-xl font-bold">
                KTM <span className="text-orange-500">Flight Deals</span>
              </h3>
            </div>

            <p className="text-gray-400 leading-relaxed text-sm">
              Your destination for discovering international flight
              offers from Kathmandu at affordable prices.
            </p>

        <div className="flex gap-3 mt-6">
             <a
               href="https://wa.me/9779707218092"
               target="_blank"
               rel="noopener noreferrer"
               aria-label="WhatsApp"
               className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-orange-500 transition"
              >
               <FaWhatsapp />
             </a>
        </div>
 </div>
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>

            <ul className="space-y-4 text-gray-400 text-sm">
              <li>
                <a href="#home" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#destinations" className="hover:text-orange-500 transition">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#offers" className="hover:text-orange-500 transition">
                  Special Offers
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-orange-500 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Information</h3>

            <ul className="space-y-5 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-orange-500 mt-1" />
                <span>Kathmandu, Nepal</span>
              </li>

              <li className="flex items-start gap-3">
                <FaEnvelope className="text-orange-500 mt-1" />
                <span>msdr9038@gmail.com</span>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-orange-500 mt-1" />
                <span>9707218092</span>
              </li>
            </ul>
          </div>

          {/* Website Information */}
          <div>
            <h3 className="text-lg font-bold mb-6">About Our Website</h3>

            <p className="text-gray-400 text-sm leading-relaxed">
              Browse manually updated international flight offers.
              Find destinations, compare displayed prices and contact
              us for further information.
            </p>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 mt-14 pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} KTM Flight Deals. All rights reserved.
          </p>

          <p>
            Made with care in Nepal.
          </p>
        </div>
      </div>

    </footer>
  );
}

export default Footer;

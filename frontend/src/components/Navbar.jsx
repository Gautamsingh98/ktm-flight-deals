
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaPlaneDeparture,
  FaBars,
  FaTimes
} from 'react-icons/fa';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Destinations', href: '#destinations' },
    { name: 'Special Offers', href: '#offers' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav className="bg-slate-950 text-white shadow-lg relative z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          onClick={closeMenu}
          className="flex items-center gap-3"
        >
          <FaPlaneDeparture className="text-orange-500 text-3xl" />

          <span className="text-xl font-bold tracking-wide">
            KTM <span className="text-orange-500">Flight Deals</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-orange-500 transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Admin Login */}
        <Link
          to="/admin/login"
          className="hidden md:block bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg font-semibold transition"
        >
          Admin Login
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl text-white p-2"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-6 py-5">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="hover:text-orange-500 transition"
              >
                {link.name}
              </a>
            ))}

            <Link
              to="/admin/login"
              onClick={closeMenu}
              className="bg-orange-500 hover:bg-orange-600 text-white text-center px-5 py-3 rounded-lg font-semibold transition"
            >
              Admin Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;

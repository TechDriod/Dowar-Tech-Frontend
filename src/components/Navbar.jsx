import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { BsLightningChargeFill } from 'react-icons/bs';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { NAV_LINKS } from '../utils/constants';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    navigate('/');
  };

  return (
    <nav
      className="sticky top-0 z-50 border-b"
      style={{ backgroundColor: '#12121a', borderColor: 'rgba(181,55,242,0.3)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-gaming font-bold text-xl">
            <BsLightningChargeFill style={{ color: '#b537f2' }} className="text-2xl" />
            <span style={{ color: '#b537f2' }}>DOWAR</span>
            <span className="text-white">TECH</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  isActive
                    ? 'font-medium transition-colors'
                    : 'text-gray-400 hover:text-white transition-colors'
                }
                style={({ isActive }) => isActive ? { color: '#b537f2' } : {}}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <FiShoppingCart className="text-xl" />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: '#b537f2' }}
                >
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            {/* Auth */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                >
                  <FiUser className="text-xl" />
                  <span className="hidden md:block text-sm">{user?.name?.split(' ')[0]}</span>
                </button>
                {userMenuOpen && (
                  <div
                    className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-1 z-50"
                    style={{ backgroundColor: '#1a1a26', border: '1px solid rgba(181,55,242,0.3)' }}
                  >
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-dark-700 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <FiUser className="text-sm" />
                      My Profile
                    </Link>
                    <Link
                      to="/order-history"
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-dark-700 transition-colors"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      Orders
                    </Link>
                    <hr style={{ borderColor: 'rgba(181,55,242,0.2)' }} className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-dark-700 transition-colors"
                    >
                      <FiLogOut className="text-sm" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="text-sm text-gray-400 hover:text-white transition-colors hidden md:block"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-sm px-4 py-2 rounded-lg font-medium text-white transition-all"
                  style={{ backgroundColor: '#b537f2' }}
                >
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-gray-400 hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t px-4 py-4 space-y-3" style={{ borderColor: 'rgba(181,55,242,0.3)', backgroundColor: '#12121a' }}>
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `block py-2 text-sm font-medium transition-colors ${isActive ? 'neon-text-purple' : 'text-gray-400 hover:text-white'}`
              }
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          {!isAuthenticated && (
            <Link
              to="/login"
              className="block py-2 text-sm text-gray-400 hover:text-white transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;

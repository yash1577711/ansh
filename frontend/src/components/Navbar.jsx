import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { useAuthStore, useCartStore } from '../store';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();
  const { getTotalItems } = useCartStore();
  const cartItems = getTotalItems();

  return (
    <nav className="navbar py-4">
      <div className="container-custom flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:shadow-soft-md transition-all">
            <span className="text-white font-bold text-lg">CC</span>
          </div>
          <span className="font-display font-bold text-lg text-dark hidden sm:block">
            Charmcaster
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Products</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>

        {/* Right Side */}
        <div className="hidden md:flex items-center gap-4">
          {/* Cart */}
          <Link to="/cart" className="relative group">
            <div className="p-2 rounded-lg hover:bg-gray-100 transition-all">
              <FaShoppingCart size={20} className="text-dark group-hover:text-primary transition-colors" />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems}
                </span>
              )}
            </div>
          </Link>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <Link to="/dashboard" className="px-4 py-2 rounded-lg hover:bg-gray-100 transition-all text-dark font-semibold text-sm">
              {user?.username || 'Dashboard'}
            </Link>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="btn-outline text-sm px-5 py-2">
                Login
              </Link>
              <Link to="/signup" className="btn-primary text-sm px-5 py-2 text-white">
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/cart" className="relative">
            <FaShoppingCart size={20} className="text-dark" />
            {cartItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartItems}
              </span>
            )}
          </Link>
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-dark p-2 hover:bg-gray-100 rounded-lg transition-all"
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 mt-4">
          <div className="container-custom py-4 space-y-3">
            <MobileNavLink to="/" onClick={() => setIsOpen(false)}>Home</MobileNavLink>
            <MobileNavLink to="/products" onClick={() => setIsOpen(false)}>Products</MobileNavLink>
            <MobileNavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>
            <div className="divider"></div>
            {isAuthenticated ? (
              <MobileNavLink to="/dashboard" onClick={() => setIsOpen(false)}>Dashboard</MobileNavLink>
            ) : (
              <div className="space-y-2 pt-2">
                <Link 
                  to="/login" 
                  className="btn-outline w-full text-center block py-2"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link 
                  to="/signup" 
                  className="btn-primary w-full text-center block py-2 text-white"
                  onClick={() => setIsOpen(false)}
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ to, children }) => (
  <Link 
    to={to}
    className="text-gray-600 font-medium hover:text-primary transition-colors text-sm"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link 
    to={to}
    onClick={onClick}
    className="block px-4 py-2 text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-all font-medium"
  >
    {children}
  </Link>
);

export default Navbar;

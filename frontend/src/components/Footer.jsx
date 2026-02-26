import React from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="font-display font-bold text-lg mb-4">
              <span className="bg-primary text-white px-3 py-2 rounded-lg inline-block">Charmcaster</span>
            </h3>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Premium light panel solutions for retail stores, studios, and homes worldwide.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                <FaWhatsapp size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors duration-300">
                <FaFacebook size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold font-display mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Home
                </a>
              </li>
              <li>
                <a href="/products" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Products
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold font-display mb-4 text-white">Support</h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Shipping Info
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Returns
                </a>
              </li>
              <li>
                <a href="/" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold font-display mb-4 text-white">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <FaPhone size={16} className="text-primary flex-shrink-0 mt-1" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm break-all">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-start gap-3">
                <FaEnvelope size={16} className="text-primary flex-shrink-0 mt-1" />
                <a href="mailto:info@charmcaster.com" className="text-gray-300 hover:text-primary transition-colors duration-300 text-sm break-all">
                  info@charmcaster.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt size={16} className="text-primary flex-shrink-0 mt-1" />
                <p className="text-gray-300 text-sm">
                  123 Light Street<br />Tech City, India 123456
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
            <p>&copy; {currentYear} Charmcaster. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

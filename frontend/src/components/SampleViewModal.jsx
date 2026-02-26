import React from 'react';
import { FaTimes, FaPhone, FaEnvelope } from 'react-icons/fa';
import { useState } from 'react';

const SampleViewModal = ({ product, isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await onSubmit(product.id, formData);
    setFormData({ email: '', phone: '', message: '' });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-lg max-w-md w-full border border-gray-700 max-h-96 overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gray-900 border-b border-gray-700 p-6 flex justify-between items-center">
          <h2 className="font-display font-bold text-xl gradient-text">
            {product?.name} Sample
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-light transition"
          >
            <FaTimes size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Product Sample Images */}
          {product?.images?.length > 0 && (
            <div className="mb-6">
              <h3 className="font-semibold font-display mb-3 text-accent">Installation Examples:</h3>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {product.images.slice(0, 4).map((img, idx) => (
                  <img
                    key={idx}
                    src={img.image}
                    alt={`Sample ${idx + 1}`}
                    className="rounded-lg h-32 w-full object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-2 font-semibold">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2 font-semibold">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div>
              <label className="block text-sm mb-2 font-semibold">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="form-input resize-none h-24"
                placeholder="Tell us about your requirements..."
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full font-bold py-2"
            >
              Request Sample
            </button>
          </form>

          {/* Direct Contact */}
          <div className="mt-6 pt-6 border-t border-gray-700">
            <p className="text-sm text-gray-400 mb-3">Or reach out directly:</p>
            <div className="flex space-x-2">
              <a
                href="https://wa.me/919876543210"
                className="flex-1 btn-secondary flex items-center justify-center space-x-2 text-sm"
              >
                <FaPhone size={16} />
                <span>WhatsApp</span>
              </a>
              <a
                href="mailto:sales@charmcaster.com"
                className="flex-1 btn-outline flex items-center justify-center space-x-2 text-sm"
              >
                <FaEnvelope size={16} />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SampleViewModal;

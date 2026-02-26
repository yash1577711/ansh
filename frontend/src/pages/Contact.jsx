import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { productService } from '../services';

const Contact = () => {
  const [loading, setLoading] = useState(false);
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
    try {
      setLoading(true);
      // This would integrate with your contact form handler
      // For now, just show success
      toast.success('Message sent successfully! We will contact you soon.');
      setFormData({ email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-32 pb-16 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-display font-bold mb-2 text-dark">
          Contact Us
        </h1>
        <p className="text-gray-600 mb-12">Get in touch for orders and inquiries</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="card p-8 border border-gray-200 space-y-6">
              <h2 className="font-display font-bold text-xl text-dark">Get In Touch</h2>
              
              <div className="flex items-start gap-4">
                <FaPhone className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-dark">Call Us</p>
                  <a href="tel:+919876543210" className="text-gray-600 hover:text-primary transition">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaEnvelope className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-dark">Email</p>
                  <a href="mailto:info@charmcaster.com" className="text-gray-600 hover:text-primary transition">
                    info@charmcaster.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-primary flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-semibold text-dark">Office</p>
                  <p className="text-gray-600">
                    123 Light Street<br />
                    Tech City, India 123456
                  </p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <p className="font-semibold text-dark mb-4">Connect on Social</p>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/919876543210"
                    className="btn-secondary flex items-center gap-2"
                  >
                    <FaWhatsapp />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    className="btn-outline"
                  >
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="card p-8 border border-gray-200 space-y-5">
              <h2 className="font-display font-bold text-xl text-dark">Send Message</h2>

              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400"
                  placeholder="+91 98765 43210"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-dark mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-dark placeholder-gray-400 h-32 resize-none"
                  placeholder="Your message here..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary-light w-full py-3 font-bold"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Contact;

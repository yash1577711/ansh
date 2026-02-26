import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaShoppingCart, FaTruck, FaLock, FaHeadset, FaCheck } from 'react-icons/fa';

const Home = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [stats, setStats] = useState({ customers: 0, products: 0, satisfaction: 0 });
  const [animatedStats, setAnimatedStats] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % 3);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Animate counters on visibility
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats(true);
      let customers = 0, products = 0, satisfaction = 0;
      const interval = setInterval(() => {
        if (customers < 10000) customers += 200;
        if (products < 500) products += 10;
        if (satisfaction < 99) satisfaction += 2;
        setStats({ customers: Math.min(customers, 10000), products: Math.min(products, 500), satisfaction: Math.min(satisfaction, 99) });
        if (customers >= 10000 && products >= 500 && satisfaction >= 99) clearInterval(interval);
      }, 30);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main className="overflow-x-hidden bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-slide-right">
              <span className="inline-block text-primary font-semibold text-sm mb-4 px-3 py-1 bg-primary/5 rounded-full">
                ✨ Welcome to Charmcaster
              </span>
              
              <h1 className="text-4xl md:text-5xl font-display font-bold text-dark mb-6 leading-tight">
                Premium Light
                <br />
                <span className="text-primary">Panels for Every Space</span>
              </h1>
              
              <p className="text-gray-600 text-lg mb-8 max-w-lg leading-relaxed">
                Transform your environment with our cutting-edge LED light panels. Perfect for retail stores, homes, offices, and professional studios. Trusted by over 500+ brands worldwide.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/products" className="btn-primary-light flex items-center justify-center gap-2 group">
                  Shop Now
                  <FaArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="btn-secondary flex items-center justify-center gap-2">
                  Explore Collection
                  <FaArrowRight size={16} />
                </button>
              </div>

              {/* Quick Features */}
              <div className="space-y-3">
                <FeatureRow icon={<FaTruck className="text-primary" />} text="Free shipping on orders above ₹500" />
                <FeatureRow icon={<FaLock className="text-primary" />} text="100% secure transactions with SSL encryption" />
                <FeatureRow icon={<FaHeadset className="text-primary" />} text="24/7 customer support available" />
              </div>
            </div>

            {/* Right Illustration */}
            <div className="hidden md:flex justify-center items-center animate-slide-left">
              <div className="w-full h-96 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl flex items-center justify-center border-2 border-gray-100 hover:shadow-soft-lg transition-shadow duration-300">
                <div className="text-center">
                  <FaShoppingCart size={80} className="text-primary/20 mx-auto mb-4" />
                  <p className="text-gray-400 text-sm">Premium Product Showcase</p>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Dots */}
          <div className="flex justify-center gap-2 mt-16">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                onClick={() => setActiveSlide(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === i ? 'bg-primary w-8' : 'bg-gray-300 w-2'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <p className="text-center text-gray-600 font-semibold mb-12">Trusted by 500+ Brands</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {['Brand 1', 'Brand 2', 'Brand 3', 'Brand 4', 'Brand 5', 'Brand 6'].map((brand, i) => (
              <div
                key={i}
                className="h-14 bg-white rounded-lg border border-gray-100 flex items-center justify-center hover:border-primary hover:shadow-soft-md transition-all duration-300 cursor-pointer group"
              >
                <span className="text-gray-400 group-hover:text-primary font-semibold text-sm">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Why Shop With Us
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We provide premium light panel solutions with unmatched quality and service
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<FaTruck className="text-primary" size={32} />}
              title="Free Shipping"
              description="Fast and free delivery on orders over ₹500. Same-day dispatch available in select areas."
            />
            <FeatureCard
              icon={<FaLock className="text-primary" size={32} />}
              title="Secure Payments"
              description="Bank-level security for all transactions. Multiple payment options including COD and card."
            />
            <FeatureCard
              icon={<FaHeadset className="text-primary" size={32} />}
              title="24/7 Support"
              description="Our dedicated team is always ready to assist. Live chat, email, and phone support available."
            />
          </div>
        </div>
      </section>

      {/* Product Highlight */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Image */}
            <div className="order-2 md:order-1 hidden md:flex">
              <div className="w-full h-96 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl flex items-center justify-center border-2 border-gray-100 group hover:shadow-soft-lg transition-all duration-300">
                <p className="text-gray-400">Premium Product Showcase</p>
              </div>
            </div>

            {/* Right Content */}
            <div className="order-1 md:order-2">
              <span className="text-primary font-semibold text-sm px-3 py-1 bg-primary/5 rounded-full inline-block mb-4">
                Featured Product
              </span>
              <h3 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
                Charmcaster Pro RGB Panel
              </h3>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Professional-grade RGB LED panel featuring 16 million colors, adjustable brightness (10%-100%), and seamless integration. Perfect for content creators, studios, and retail displays with precision color control.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-gray-700">
                  <FaCheck className="text-primary flex-shrink-0" size={18} />
                  <span>Studio-grade color accuracy and precision</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <FaCheck className="text-primary flex-shrink-0" size={18} />
                  <span>2-year warranty with replacement guarantee</span>
                </li>
                <li className="flex items-center gap-3 text-gray-700">
                  <FaCheck className="text-primary flex-shrink-0" size={18} />
                  <span>Easy 5-minute installation & setup</span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary-light flex items-center justify-center gap-2 group">
                  <FaShoppingCart size={18} />
                  Add to Cart
                </button>
                <Link to="/products" className="btn-secondary flex items-center justify-center gap-2">
                  View Details
                  <FaArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <StatCard number={`${stats.customers === 10000 ? '10K' : Math.floor(stats.customers/1000) || 0}${stats.customers < 10000 ? 'K+' : '+'}`} label="Happy Customers" />
            <StatCard number={`${stats.products}${stats.products === 500 ? '' : '+'}`} label="Products Available" />
            <StatCard number={`${stats.satisfaction}%`} label="Customer Satisfaction" />
            <StatCard number="24/7" label="Round the Clock Support" />
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-dark mb-4">
              Latest from Our Blog
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Tips, trends, and insights about premium lighting solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <BlogCard
              title="Top 5 LED Panel Trends in 2024"
              excerpt="Discover the hottest trends in LED lighting technology and how they can transform your space with smart controls."
              emoji="📊"
            />
            <BlogCard
              title="Complete LED Lighting Buying Guide"
              excerpt="A comprehensive guide to choosing the right light panel for your needs, budget, and professional requirements."
              emoji="💡"
            />
            <BlogCard
              title="Professional Lighting Setup Tips"
              excerpt="Expert tips for setting up professional grade lighting in your studio, retail store, or creative workspace."
              emoji="🎬"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Browse our collection of premium light panels and find the perfect solution for your needs
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:shadow-soft-lg"
          >
            Shop Now
            <FaArrowRight size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
};

const FeatureRow = ({ icon, text }) => (
  <div className="flex items-center gap-3">
    <span className="text-xl">{icon}</span>
    <span className="text-gray-700 font-medium">{text}</span>
  </div>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="card p-8 hover:shadow-soft-lg transition-all duration-300 group">
    <div className="mb-4 inline-flex p-4 bg-primary/10 rounded-lg group-hover:bg-primary/15 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-display font-bold text-dark mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </div>
);

const StatCard = ({ number, label }) => (
  <div className="text-center">
    <div className="text-4xl md:text-5xl font-display font-bold text-primary mb-2">
      {number}
    </div>
    <p className="text-gray-600 font-medium">{label}</p>
  </div>
);

const BlogCard = ({ title, excerpt, emoji }) => (
  <div className="card overflow-hidden hover:shadow-soft-lg group transition-all duration-300">
    <div className="w-full h-48 bg-gradient-to-br from-primary/5 to-primary/10 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
      {emoji}
    </div>
    <div className="p-6">
      <h3 className="text-lg font-display font-bold text-dark mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{excerpt}</p>
      <button className="text-primary font-semibold flex items-center gap-2 text-sm hover:gap-3 transition-all">
        Read More
        <FaArrowRight size={14} />
      </button>
    </div>
  </div>
);

export default Home;

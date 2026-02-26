import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaCheck, FaStar, FaTruck, FaShieldAlt } from 'react-icons/fa';
import ProductCard from '../components/ProductCard';
import { productService } from '../services';
import { toast } from 'react-toastify';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        setLoading(true);
        const data = await productService.getFeaturedProducts();
        setFeaturedProducts(data);
      } catch (error) {
        toast.error('Failed to load featured products');
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="hero-gradient py-20 md:py-40 px-4 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-400/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div className="space-y-8 animate-slide-right">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                Premium
                <br />
                <span className="gradient-text text-7xl md:text-8xl">Light Panels</span>
                <br />
                For Every Space
              </h1>
            </div>

            <p className="text-xl text-gray-300 leading-relaxed max-w-md">
              Illuminate your world with cutting-edge LED technology. Professional quality, stunning aesthetics, and affordable prices - all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/products" 
                className="btn-primary flex items-center justify-center gap-3 text-lg px-8 py-4 group"
              >
                <span>Explore Products</span>
                <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
              <button
                onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline flex items-center justify-center gap-3 text-lg px-8 py-4"
              >
                Learn More
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-8">
              <Feature icon={<FaTruck size={20} />} title="Free Delivery" desc="On orders above ₹500" />
              <Feature icon={<FaShieldAlt size={20} />} title="2 Year Warranty" desc="Full coverage included" />
            </div>
          </div>

          {/* Right Image/Showcase */}
          <div className="relative h-96 md:h-full min-h-96 animate-slide-left">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/20 to-blue-500/20 rounded-3xl blur-2xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl border border-cyan-400/20 flex items-center justify-center overflo">
              <div className="text-center p-8">
                <h3 className="text-2xl font-bold mb-4 gradient-text">Charmcaster Professional</h3>
                <p className="text-gray-300 mb-6">Premium RGB LED Panels</p>
                <div className="inline-block p-6 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 rounded-2xl border border-cyan-400/30">
                  <svg className="w-24 h-24 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-4 gradient-text">Why Choose Us</h2>
          <p className="text-center text-gray-400 text-lg mb-16 max-w-2xl mx-auto">
            We provide premium light panel solutions with exceptional quality and customer service
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Premium Quality" 
              description="Certified and tested light panels for durability and performance" 
              icon="⭐"
            />
            <FeatureCard 
              title="Competitive Prices" 
              description="Best prices for premium products with flexible payment options" 
              icon="💰"
            />
            <FeatureCard 
              title="Expert Support" 
              description="Dedicated team ready to assist with installation and support" 
              icon="🎯"
            />
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-5xl font-bold mb-4 gradient-text">Featured Collection</h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Handpicked premium light panels perfect for retail, homes, and professional spaces
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-96">
              <div className="spinner"></div>
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {featuredProducts.map((product, index) => (
                <div key={product.id} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-400 text-lg">No products available yet</p>
            </div>
          )}

          <div className="text-center">
            <Link 
              to="/products" 
              className="btn-primary inline-flex items-center gap-2 px-10 py-4 text-lg font-bold hover:scale-110 transition-transform duration-300"
            >
              View All Products
              <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 blur-2xl"></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="text-5xl font-bold mb-6 gradient-text">Ready to Brighten Your Space?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of satisfied customers who have transformed their spaces with our premium light panels
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary px-10 py-4 text-lg font-bold">
              Shop Now
            </Link>
            <Link to="/contact" className="btn-outline px-10 py-4 text-lg font-bold">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

const Feature = ({ icon, title, desc }) => (
  <div className="flex items-start gap-3">
    <div className="text-cyan-400 mt-1">{icon}</div>
    <div>
      <h4 className="font-bold text-white mb-1">{title}</h4>
      <p className="text-sm text-gray-400">{desc}</p>
    </div>
  </div>
);

const FeatureCard = ({ title, description, icon }) => (
  <div className="group p-8 rounded-2xl border border-gray-700/50 bg-gradient-to-br from-gray-800/50 to-gray-900/50 hover:border-cyan-400/50 transition-all duration-500 hover:shadow-glow-md">
    <div className="text-5xl mb-6">{icon}</div>
    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
  </div>
);

export default Home;

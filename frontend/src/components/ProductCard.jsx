import React, { useState } from 'react';
import { FaShoppingCart, FaEye, FaHeart } from 'react-icons/fa';
import { useCartStore } from '../store';

const ProductCard = ({ product, onSampleClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const { addItem } = useCartStore();

  const handleAddToCart = () => {
    addItem(product);
  };

  const handleSampleClick = () => {
    if (onSampleClick) {
      onSampleClick(product);
    }
  };

  const handleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  return (
    <div className="card overflow-hidden hover:shadow-soft-lg h-full flex flex-col transition-all duration-300 group">
      {/* Image Container */}
      <div className="relative overflow-hidden h-64 bg-gray-100">
        <img
          src={product.featured_image || 'https://via.placeholder.com/300x300?text=' + product.name}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Discount Badge */}
        {product.discount_price && (
          <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-lg font-bold text-sm shadow-soft-md">
            -{Math.round(((product.price - product.discount_price) / product.price) * 100)}%
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlist}
          className="absolute top-4 left-4 p-2 rounded-lg bg-white shadow-soft-md hover:shadow-soft-lg transition-all duration-300"
        >
          <FaHeart size={18} className={isWishlisted ? 'text-red-500' : 'text-gray-300'} />
        </button>

        {/* Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 flex items-end justify-center pb-4 gap-2">
            <button
              onClick={handleSampleClick}
              className="btn-secondary flex items-center gap-2 text-sm px-3 py-2"
            >
              <FaEye size={16} />
              <span>View</span>
            </button>
            <button
              onClick={handleAddToCart}
              className="btn-primary-light flex items-center gap-2 text-sm px-3 py-2"
            >
              <FaShoppingCart size={16} />
              <span>Add</span>
            </button>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs text-primary uppercase font-semibold mb-2">{product.category || 'Product'}</p>
        
        <h3 className="font-display font-bold text-lg text-dark mb-2 line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>
        
        {/* Price Row */}
        <div className="flex items-center justify-between mb-3 pt-2 border-t border-gray-100">
          <div className="flex items-center gap-2">
            {product.discount_price ? (
              <>
                <span className="text-primary font-bold text-lg">₹{product.discount_price}</span>
                <span className="text-gray-400 line-through text-sm">₹{product.price}</span>
              </>
            ) : (
              <span className="text-primary font-bold text-lg">₹{product.price}</span>
            )}
          </div>
          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
            product.stock > 0
              ? 'bg-green-100 text-green-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {product.stock > 0 ? 'In Stock' : 'Out'}
          </span>
        </div>

        {/* Rating (placeholder) */}
        <div className="flex items-center gap-1 text-sm">
          <span className="text-yellow-400">★★★★★</span>
          <span className="text-gray-500">(12)</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

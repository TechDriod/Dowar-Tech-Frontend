import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiStar, FiZap } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();

  const {
    id,
    name,
    price,
    originalPrice,
    image,
    rating,
    reviewCount,
    specs,
    badge,
    inStock = true,
  } = product;

  const discount = originalPrice
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : null;

  return (
    <div className="gaming-card overflow-hidden flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden h-52" style={{ backgroundColor: '#1a1a26' }}>
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <FiZap className="text-6xl opacity-20" style={{ color: '#b537f2' }} />
          </div>
        )}
        {badge && (
          <span
            className="absolute top-3 left-3 text-xs font-bold px-2 py-1 rounded"
            style={{ backgroundColor: '#b537f2', color: 'white' }}
          >
            {badge}
          </span>
        )}
        {discount && (
          <span
            className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded"
            style={{ backgroundColor: '#39ff14', color: '#0a0a0f' }}
          >
            -{discount}%
          </span>
        )}
        {!inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <Link to={`/products/${id}`}>
          <h3 className="font-semibold text-white hover:text-purple-300 transition-colors line-clamp-2 mb-2">
            {name}
          </h3>
        </Link>

        {/* Specs */}
        {specs && (
          <div className="flex flex-wrap gap-1 mb-3">
            {Object.entries(specs).slice(0, 3).map(([key, value]) => (
              <span
                key={key}
                className="text-xs px-2 py-1 rounded"
                style={{ backgroundColor: 'rgba(181,55,242,0.15)', color: '#b537f2', border: '1px solid rgba(181,55,242,0.3)' }}
              >
                {value}
              </span>
            ))}
          </div>
        )}

        {/* Rating */}
        {rating !== undefined && (
          <div className="flex items-center gap-1 mb-3">
            <FiStar className="text-yellow-400 fill-current text-sm" />
            <span className="text-white text-sm font-medium">{rating.toFixed(1)}</span>
            {reviewCount !== undefined && (
              <span className="text-gray-400 text-xs">({reviewCount})</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-4 mt-auto">
          <span className="text-xl font-bold" style={{ color: '#00f5ff' }}>
            ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </span>
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={() => inStock && addItem(product)}
          disabled={!inStock}
          className={`w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-semibold text-sm transition-all ${
            inStock
              ? 'btn-neon-purple'
              : 'bg-gray-700 text-gray-500 cursor-not-allowed'
          }`}
        >
          <FiShoppingCart />
          {inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

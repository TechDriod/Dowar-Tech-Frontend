import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="gaming-card p-4 flex gap-4">
      {/* Image */}
      <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0" style={{ backgroundColor: '#1a1a26' }}>
        {item.image ? (
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-600">
            <span className="text-2xl">⚡</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex-grow min-w-0">
        <Link
          to={`/products/${item.id}`}
          className="font-semibold text-white hover:text-purple-300 transition-colors line-clamp-1 block mb-1"
        >
          {item.name}
        </Link>
        <p className="text-sm font-bold mb-3" style={{ color: '#00f5ff' }}>
          ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>

        {/* Quantity controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center border rounded-lg overflow-hidden" style={{ borderColor: 'rgba(181,55,242,0.4)' }}>
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="px-3 py-1 text-gray-400 hover:text-white hover:bg-purple-900 transition-colors"
            >
              <FiMinus className="text-sm" />
            </button>
            <span className="px-3 py-1 text-white font-medium min-w-[2rem] text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="px-3 py-1 text-gray-400 hover:text-white hover:bg-purple-900 transition-colors"
            >
              <FiPlus className="text-sm" />
            </button>
          </div>

          <button
            onClick={() => removeItem(item.id)}
            className="p-2 text-red-400 hover:text-red-300 hover:bg-red-900 hover:bg-opacity-20 rounded-lg transition-colors"
          >
            <FiTrash2 className="text-sm" />
          </button>
        </div>
      </div>

      {/* Line total */}
      <div className="text-right flex-shrink-0">
        <p className="font-bold text-white">
          ${(item.price * item.quantity).toLocaleString('en-US', { minimumFractionDigits: 2 })}
        </p>
      </div>
    </div>
  );
};

export default CartItem;

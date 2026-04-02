import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiShoppingBag } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const CartSummary = () => {
  const { subtotal, tax, shipping, total, itemCount } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div className="gaming-card p-6">
      <h2 className="text-xl font-bold text-white mb-6">Order Summary</h2>

      <div className="space-y-3 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})</span>
          <span className="text-white">${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Tax (8%)</span>
          <span className="text-white">${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Shipping</span>
          <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        {shipping > 0 && (
          <p className="text-xs text-gray-500">
            Free shipping on orders over $1,000
          </p>
        )}
        <div className="border-t pt-3" style={{ borderColor: 'rgba(181,55,242,0.3)' }}>
          <div className="flex justify-between font-bold text-lg">
            <span className="text-white">Total</span>
            <span style={{ color: '#00f5ff' }}>${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        className="btn-neon-purple w-full flex items-center justify-center gap-2 text-base"
      >
        <FiShoppingBag />
        {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
      </button>

      <Link
        to="/products"
        className="block text-center mt-4 text-sm text-gray-400 hover:text-white transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default CartSummary;

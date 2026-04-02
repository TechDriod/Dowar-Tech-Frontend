import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck, FiChevronRight } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';
import { validateRequired, validateCardNumber, validateCardExpiry, validateCVV, validatePhone } from '../utils/validators';
import toast from 'react-hot-toast';

const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const { items, subtotal, tax, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [shippingData, setShippingData] = useState({ fullName: '', email: '', phone: '', address: '', city: '', state: '', zipCode: '', country: 'US' });
  const [paymentData, setPaymentData] = useState({ cardNumber: '', cardName: '', expiry: '', cvv: '' });
  const [errors, setErrors] = useState({});

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    ['fullName', 'email', 'phone', 'address', 'city', 'state', 'zipCode'].forEach((field) => {
      const err = validateRequired(shippingData[field], field);
      if (err) newErrors[field] = err;
    });
    const phoneErr = validatePhone(shippingData.phone);
    if (phoneErr) newErrors.phone = phoneErr;
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setErrors({});
    setStep(1);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    const cardErr = validateCardNumber(paymentData.cardNumber);
    if (cardErr) newErrors.cardNumber = cardErr;
    const expiryErr = validateCardExpiry(paymentData.expiry);
    if (expiryErr) newErrors.expiry = expiryErr;
    const cvvErr = validateCVV(paymentData.cvv);
    if (cvvErr) newErrors.cvv = cvvErr;
    const nameErr = validateRequired(paymentData.cardName, 'Card name');
    if (nameErr) newErrors.cardName = nameErr;
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    setErrors({});
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      await orderAPI.create({ items, shippingData, total });
      clearCart();
      toast.success('Order placed successfully!');
      navigate('/order-history');
    } catch {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, value, onChange, type = 'text', error, placeholder }) => (
    <div>
      <label className="block text-sm text-gray-400 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange({ ...shippingData, [name]: e.target.value })}
        placeholder={placeholder}
        className={`gaming-input ${error ? 'border-red-500' : ''}`}
      />
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <h1 className="text-3xl font-gaming font-bold text-white mb-8">
        <span style={{ color: '#b537f2' }}>Secure</span> Checkout
      </h1>

      {/* Progress Steps */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                style={i <= step ? { backgroundColor: '#b537f2', color: 'white' } : { backgroundColor: '#1a1a26', color: '#666' }}
              >
                {i < step ? <FiCheck /> : i + 1}
              </div>
              <span className={`text-sm ${i <= step ? 'text-white' : 'text-gray-500'}`}>{s}</span>
            </div>
            {i < STEPS.length - 1 && (
              <FiChevronRight className="mx-3 text-gray-600 flex-shrink-0" />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Step 0: Shipping */}
          {step === 0 && (
            <form onSubmit={handleShippingSubmit} className="gaming-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-white mb-4">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm text-gray-400 mb-1">Full Name</label>
                  <input className={`gaming-input ${errors.fullName ? 'border-red-500' : ''}`} value={shippingData.fullName} onChange={(e) => setShippingData({ ...shippingData, fullName: e.target.value })} placeholder="John Doe" />
                  {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Email</label>
                  <input type="email" className={`gaming-input ${errors.email ? 'border-red-500' : ''}`} value={shippingData.email} onChange={(e) => setShippingData({ ...shippingData, email: e.target.value })} placeholder="john@example.com" />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Phone</label>
                  <input className={`gaming-input ${errors.phone ? 'border-red-500' : ''}`} value={shippingData.phone} onChange={(e) => setShippingData({ ...shippingData, phone: e.target.value })} placeholder="+1 555-000-0000" />
                  {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div className="col-span-2">
                  <label className="block text-sm text-gray-400 mb-1">Address</label>
                  <input className={`gaming-input ${errors.address ? 'border-red-500' : ''}`} value={shippingData.address} onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })} placeholder="123 Main St" />
                  {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">City</label>
                  <input className={`gaming-input ${errors.city ? 'border-red-500' : ''}`} value={shippingData.city} onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })} placeholder="New York" />
                  {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">State</label>
                  <input className={`gaming-input ${errors.state ? 'border-red-500' : ''}`} value={shippingData.state} onChange={(e) => setShippingData({ ...shippingData, state: e.target.value })} placeholder="NY" />
                  {errors.state && <p className="text-red-400 text-xs mt-1">{errors.state}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">ZIP Code</label>
                  <input className={`gaming-input ${errors.zipCode ? 'border-red-500' : ''}`} value={shippingData.zipCode} onChange={(e) => setShippingData({ ...shippingData, zipCode: e.target.value })} placeholder="10001" />
                  {errors.zipCode && <p className="text-red-400 text-xs mt-1">{errors.zipCode}</p>}
                </div>
              </div>
              <button type="submit" className="btn-neon-purple w-full py-3 mt-4">Continue to Payment</button>
            </form>
          )}

          {/* Step 1: Payment */}
          {step === 1 && (
            <form onSubmit={handlePaymentSubmit} className="gaming-card p-6 space-y-4">
              <h2 className="text-xl font-bold text-white mb-4">Payment Details</h2>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Card Number</label>
                <input className={`gaming-input ${errors.cardNumber ? 'border-red-500' : ''}`} value={paymentData.cardNumber} onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })} placeholder="1234 5678 9012 3456" />
                {errors.cardNumber && <p className="text-red-400 text-xs mt-1">{errors.cardNumber}</p>}
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Cardholder Name</label>
                <input className={`gaming-input ${errors.cardName ? 'border-red-500' : ''}`} value={paymentData.cardName} onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })} placeholder="John Doe" />
                {errors.cardName && <p className="text-red-400 text-xs mt-1">{errors.cardName}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Expiry (MM/YY)</label>
                  <input className={`gaming-input ${errors.expiry ? 'border-red-500' : ''}`} value={paymentData.expiry} onChange={(e) => setPaymentData({ ...paymentData, expiry: e.target.value })} placeholder="12/26" />
                  {errors.expiry && <p className="text-red-400 text-xs mt-1">{errors.expiry}</p>}
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">CVV</label>
                  <input className={`gaming-input ${errors.cvv ? 'border-red-500' : ''}`} value={paymentData.cvv} onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })} placeholder="123" maxLength={4} />
                  {errors.cvv && <p className="text-red-400 text-xs mt-1">{errors.cvv}</p>}
                </div>
              </div>
              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(0)} className="flex-1 py-3 border border-gray-600 rounded-lg text-gray-300 hover:text-white transition-colors">Back</button>
                <button type="submit" className="flex-1 btn-neon-purple py-3">Review Order</button>
              </div>
            </form>
          )}

          {/* Step 2: Review */}
          {step === 2 && (
            <div className="gaming-card p-6">
              <h2 className="text-xl font-bold text-white mb-4">Review Your Order</h2>
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-300">{item.name} × {item.quantity}</span>
                    <span className="text-white">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 space-y-2 mb-6" style={{ borderColor: 'rgba(181,55,242,0.2)' }}>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Subtotal</span><span className="text-white">${subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Tax</span><span className="text-white">${tax.toFixed(2)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-400">Shipping</span><span className="text-white">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span></div>
                <div className="flex justify-between font-bold text-lg pt-2"><span className="text-white">Total</span><span style={{ color: '#00f5ff' }}>${total.toFixed(2)}</span></div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 py-3 border border-gray-600 rounded-lg text-gray-300 hover:text-white transition-colors">Back</button>
                <button onClick={handlePlaceOrder} disabled={loading} className="flex-1 btn-neon-purple py-3">
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order summary sidebar */}
        <div className="gaming-card p-4 h-fit">
          <h3 className="font-bold text-white mb-3">Order Summary</h3>
          <div className="space-y-2 text-sm">
            {items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span className="text-gray-400 line-clamp-1">{item.name} ×{item.quantity}</span>
                <span className="text-white ml-2">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-2 flex justify-between font-bold" style={{ borderColor: 'rgba(181,55,242,0.2)' }}>
              <span className="text-white">Total</span>
              <span style={{ color: '#00f5ff' }}>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

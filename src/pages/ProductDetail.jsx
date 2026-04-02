import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiStar, FiShoppingCart, FiArrowLeft, FiCheck } from 'react-icons/fi';
import Loading from '../components/common/Loading';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';

const DEMO_PRODUCT = {
  id: '1', name: 'Phantom Pro X Gaming PC', price: 1799.99, originalPrice: 2099.99,
  rating: 4.8, reviewCount: 124, badge: 'BESTSELLER', inStock: true,
  description: 'The Phantom Pro X is our flagship mid-range gaming PC built for serious gamers. Featuring the latest AMD Ryzen 9 7900X processor and NVIDIA RTX 4070 Ti graphics card, this machine handles everything from competitive esports to demanding AAA titles with ease.',
  specs: { CPU: 'AMD Ryzen 9 7900X', GPU: 'NVIDIA RTX 4070 Ti', RAM: '32GB DDR5 5600MHz', Storage: '2TB NVMe SSD', Motherboard: 'ASUS ROG Strix X670E', 'Power Supply': '850W 80+ Gold', Cooling: '360mm AIO Liquid Cooler', Case: 'Phanteks Eclipse P500A' },
  features: ['RGB lighting throughout', 'Tool-less side panel access', 'Pre-installed Windows 11', '2-year warranty included'],
  reviews: [
    { id: 1, author: 'GamerPro2024', rating: 5, date: '2024-01-15', comment: 'Absolutely amazing machine! Runs every game at max settings effortlessly.' },
    { id: 2, author: 'TechEnthusiast', rating: 4, date: '2024-01-10', comment: 'Great value for the price. Very fast and quiet. Would recommend!' },
  ],
};

const ProductDetail = () => {
  const { id } = useParams();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    productAPI.getById(id)
      .then((res) => setProduct(res.data))
      .catch(() => setProduct(DEMO_PRODUCT))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <Loading fullScreen />;
  if (!product) return <div className="text-center py-16 text-gray-400">Product not found</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <Link to="/products" className="flex items-center gap-2 text-gray-400 hover:text-white mb-6 transition-colors">
        <FiArrowLeft /> Back to Products
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
        {/* Image */}
        <div
          className="aspect-square rounded-xl flex items-center justify-center"
          style={{ backgroundColor: '#1a1a26', border: '1px solid rgba(181,55,242,0.3)' }}
        >
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-8 rounded-xl" />
          ) : (
            <span className="text-8xl opacity-20">⚡</span>
          )}
        </div>

        {/* Info */}
        <div>
          {product.badge && (
            <span className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-3" style={{ backgroundColor: '#b537f2', color: 'white' }}>
              {product.badge}
            </span>
          )}
          <h1 className="text-3xl font-bold text-white mb-3">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} className={`${i < Math.round(product.rating) ? 'fill-current' : ''} text-yellow-400`} />
              ))}
            </div>
            <span className="text-white font-medium">{product.rating?.toFixed(1)}</span>
            <span className="text-gray-400 text-sm">({product.reviewCount} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl font-bold" style={{ color: '#00f5ff' }}>
              ${product.price?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-gray-500 line-through">
                ${product.originalPrice?.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            )}
          </div>

          <p className="text-gray-300 leading-relaxed mb-6">{product.description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-gray-400 text-sm">Quantity:</span>
            <div className="flex items-center border rounded-lg overflow-hidden" style={{ borderColor: 'rgba(181,55,242,0.4)' }}>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">−</button>
              <span className="px-4 py-2 text-white font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-gray-400 hover:text-white transition-colors">+</button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`w-full flex items-center justify-center gap-2 py-4 text-lg font-semibold rounded-lg transition-all ${product.inStock ? 'btn-neon-purple' : 'bg-gray-700 text-gray-500 cursor-not-allowed'}`}
          >
            {added ? <><FiCheck /> Added!</> : <><FiShoppingCart /> Add to Cart</>}
          </button>

          {/* Features */}
          {product.features && (
            <div className="mt-6 space-y-2">
              {product.features.map((feature, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-300 text-sm">
                  <FiCheck style={{ color: '#39ff14' }} /> {feature}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Specs */}
      {product.specs && (
        <div className="gaming-card p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Technical Specifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(product.specs).map(([key, value]) => (
              <div key={key} className="flex items-start gap-3 py-2 border-b" style={{ borderColor: 'rgba(181,55,242,0.1)' }}>
                <span className="text-gray-400 text-sm min-w-[120px]">{key}</span>
                <span className="text-white text-sm font-medium">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Customer Reviews</h2>
          <div className="space-y-4">
            {product.reviews.map((review) => (
              <div key={review.id} className="gaming-card p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-white">{review.author}</span>
                  <span className="text-gray-500 text-sm">{review.date}</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className={`text-sm ${i < review.rating ? 'fill-current text-yellow-400' : 'text-gray-600'}`} />
                  ))}
                </div>
                <p className="text-gray-300 text-sm">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;

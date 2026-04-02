import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiZap, FiShield, FiTruck } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Loading from '../components/common/Loading';
import { productAPI } from '../services/api';

const FEATURES = [
  { icon: <FiZap />, title: 'High Performance', desc: 'Top-tier components for maximum gaming power' },
  { icon: <FiShield />, title: '2-Year Warranty', desc: 'Full coverage on all gaming systems' },
  { icon: <FiTruck />, title: 'Free Shipping', desc: 'Free delivery on orders over $1,000' },
];

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getFeatured()
      .then((res) => setFeatured(res.data?.slice(0, 4) || []))
      .catch(() => setFeatured(DEMO_PRODUCTS))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="fade-in">
      {/* Hero */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #12121a 50%, #1a0a2e 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #b537f2 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div
            className="inline-block text-xs font-bold tracking-widest px-4 py-2 rounded-full mb-6 uppercase"
            style={{ backgroundColor: 'rgba(181,55,242,0.2)', color: '#b537f2', border: '1px solid rgba(181,55,242,0.4)' }}
          >
            ⚡ Next-Gen Gaming Systems
          </div>
          <h1 className="text-5xl md:text-7xl font-gaming font-black mb-6 leading-tight">
            <span className="text-white">DOMINATE</span>
            <br />
            <span style={{ color: '#b537f2' }}>YOUR GAME</span>
          </h1>
          <p className="text-gray-300 text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover premium gaming PCs built for maximum performance. From entry-level to extreme builds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/products"
              className="btn-neon-purple flex items-center justify-center gap-2 text-lg px-8 py-4"
            >
              Shop Now <FiArrowRight />
            </Link>
            <Link
              to="/products?category=gaming-pc"
              className="flex items-center justify-center gap-2 text-lg px-8 py-4 rounded-lg border font-semibold text-white transition-all hover:bg-white hover:bg-opacity-5"
              style={{ borderColor: 'rgba(0,245,255,0.5)', color: '#00f5ff' }}
            >
              View Builds
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16" style={{ backgroundColor: '#12121a' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FEATURES.map((f, i) => (
              <div key={i} className="text-center p-6">
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-full text-2xl mb-4"
                  style={{ backgroundColor: 'rgba(181,55,242,0.2)', color: '#b537f2' }}
                >
                  {f.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-gaming font-bold text-white mb-4">
            Featured <span style={{ color: '#b537f2' }}>Builds</span>
          </h2>
          <p className="text-gray-400">Hand-picked high-performance gaming systems</p>
        </div>
        {loading ? (
          <Loading />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
        <div className="text-center mt-10">
          <Link to="/products" className="btn-neon-cyan inline-flex items-center gap-2 px-8 py-3">
            View All Products <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

// Demo data when API isn't available
const DEMO_PRODUCTS = [
  {
    id: '1', name: 'Phantom Pro X Gaming PC', price: 1799.99, originalPrice: 2099.99,
    rating: 4.8, reviewCount: 124, badge: 'BESTSELLER',
    specs: { CPU: 'Ryzen 9 7900X', GPU: 'RTX 4070 Ti', RAM: '32GB DDR5' },
  },
  {
    id: '2', name: 'Vortex Elite Gaming Rig', price: 2499.99,
    rating: 4.9, reviewCount: 87, badge: 'NEW',
    specs: { CPU: 'i9-13900K', GPU: 'RTX 4090', RAM: '64GB DDR5' },
  },
  {
    id: '3', name: 'Storm Entry Gaming PC', price: 899.99, originalPrice: 999.99,
    rating: 4.5, reviewCount: 312,
    specs: { CPU: 'Ryzen 5 7600', GPU: 'RTX 4060', RAM: '16GB DDR5' },
  },
  {
    id: '4', name: 'Nova Ultra Workstation', price: 3299.99,
    rating: 4.7, reviewCount: 45, badge: 'PRO',
    specs: { CPU: 'i9-14900K', GPU: 'RTX 4080', RAM: '128GB DDR5' },
  },
];

export default Home;

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FiSearch, FiFilter, FiX } from 'react-icons/fi';
import ProductCard from '../components/ProductCard';
import Loading from '../components/common/Loading';
import { productAPI } from '../services/api';
import { PRODUCT_CATEGORIES, SORT_OPTIONS } from '../utils/constants';

const DEMO_PRODUCTS = [
  { id: '1', name: 'Phantom Pro X Gaming PC', price: 1799.99, originalPrice: 2099.99, rating: 4.8, reviewCount: 124, badge: 'BESTSELLER', category: 'gaming-pc', specs: { CPU: 'Ryzen 9 7900X', GPU: 'RTX 4070 Ti', RAM: '32GB DDR5' } },
  { id: '2', name: 'Vortex Elite Gaming Rig', price: 2499.99, rating: 4.9, reviewCount: 87, badge: 'NEW', category: 'gaming-pc', specs: { CPU: 'i9-13900K', GPU: 'RTX 4090', RAM: '64GB DDR5' } },
  { id: '3', name: 'Storm Entry Gaming PC', price: 899.99, originalPrice: 999.99, rating: 4.5, reviewCount: 312, category: 'gaming-pc', specs: { CPU: 'Ryzen 5 7600', GPU: 'RTX 4060', RAM: '16GB DDR5' } },
  { id: '4', name: 'Nova Ultra Workstation', price: 3299.99, rating: 4.7, reviewCount: 45, badge: 'PRO', category: 'gaming-pc', specs: { CPU: 'i9-14900K', GPU: 'RTX 4080', RAM: '128GB DDR5' } },
  { id: '5', name: 'RTX 4080 Super Graphics Card', price: 799.99, rating: 4.9, reviewCount: 201, category: 'components', specs: { VRAM: '16GB', Interface: 'PCIe 4.0' } },
  { id: '6', name: 'Mechanical Gaming Keyboard RGB', price: 129.99, originalPrice: 159.99, rating: 4.6, reviewCount: 433, category: 'peripherals', specs: { Switch: 'Cherry MX Red', Backlight: 'RGB' } },
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [sort, setSort] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const fetchProducts = useCallback(() => {
    setLoading(true);
    productAPI.getAll({ category: category !== 'all' ? category : undefined, q: search || undefined, sort })
      .then((res) => setProducts(res.data || []))
      .catch(() => {
        let result = [...DEMO_PRODUCTS];
        if (category !== 'all') result = result.filter((p) => p.category === category);
        if (search) result = result.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));
        setProducts(result);
      })
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSearch = (e) => {
    e.preventDefault();
    const newParams = new URLSearchParams(searchParams);
    if (search) newParams.set('q', search); else newParams.delete('q');
    setSearchParams(newParams);
    fetchProducts();
  };

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    const newParams = new URLSearchParams(searchParams);
    if (cat !== 'all') newParams.set('category', cat); else newParams.delete('category');
    setSearchParams(newParams);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-gaming font-bold text-white">
            <span style={{ color: '#b537f2' }}>Gaming</span> Products
          </h1>
          <p className="text-gray-400 text-sm mt-1">{products.length} products found</p>
        </div>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 flex-1 max-w-md">
          <div className="relative flex-1">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="gaming-input pl-10"
            />
          </div>
          <button type="submit" className="btn-neon-purple px-4 py-2">
            <FiSearch />
          </button>
          <button
            type="button"
            className="px-4 py-2 border border-gray-600 rounded-lg text-gray-400 hover:text-white hover:border-purple-500 transition-colors md:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FiFilter />
          </button>
        </form>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`w-56 flex-shrink-0 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div className="gaming-card p-4 mb-4">
            <h3 className="font-semibold text-white mb-3">Categories</h3>
            <div className="space-y-2">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`w-full text-left text-sm py-2 px-3 rounded-lg transition-colors ${
                    category === cat.id
                      ? 'font-semibold'
                      : 'text-gray-400 hover:text-white'
                  }`}
                  style={category === cat.id ? { color: '#b537f2', backgroundColor: 'rgba(181,55,242,0.15)' } : {}}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="gaming-card p-4">
            <h3 className="font-semibold text-white mb-3">Sort By</h3>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="gaming-input text-sm"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value} style={{ backgroundColor: '#12121a' }}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="flex-1">
          {/* Active filters */}
          {(category !== 'all' || search) && (
            <div className="flex flex-wrap gap-2 mb-4">
              {category !== 'all' && (
                <span
                  className="flex items-center gap-1 text-sm px-3 py-1 rounded-full"
                  style={{ backgroundColor: 'rgba(181,55,242,0.2)', color: '#b537f2' }}
                >
                  {PRODUCT_CATEGORIES.find((c) => c.id === category)?.label}
                  <button onClick={() => handleCategoryChange('all')}><FiX /></button>
                </span>
              )}
              {search && (
                <span
                  className="flex items-center gap-1 text-sm px-3 py-1 rounded-full"
                  style={{ backgroundColor: 'rgba(0,245,255,0.2)', color: '#00f5ff' }}
                >
                  "{search}"
                  <button onClick={() => { setSearch(''); fetchProducts(); }}><FiX /></button>
                </span>
              )}
            </div>
          )}

          {loading ? (
            <Loading />
          ) : products.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 text-xl mb-4">No products found</p>
              <button onClick={() => { setSearch(''); handleCategoryChange('all'); }} className="btn-neon-purple px-6 py-3">
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

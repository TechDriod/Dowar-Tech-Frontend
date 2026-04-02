import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPackage, FiEye } from 'react-icons/fi';
import Loading from '../components/common/Loading';
import { orderAPI } from '../services/api';
import { ORDER_STATUS } from '../utils/constants';

const STATUS_STYLES = {
  [ORDER_STATUS.PENDING]: { label: 'Pending', color: '#fbbf24' },
  [ORDER_STATUS.PROCESSING]: { label: 'Processing', color: '#00f5ff' },
  [ORDER_STATUS.SHIPPED]: { label: 'Shipped', color: '#b537f2' },
  [ORDER_STATUS.DELIVERED]: { label: 'Delivered', color: '#39ff14' },
  [ORDER_STATUS.CANCELLED]: { label: 'Cancelled', color: '#ef4444' },
};

const DEMO_ORDERS = [
  { id: 'ORD-001', createdAt: '2024-01-15', status: 'delivered', total: 1799.99, items: [{ name: 'Phantom Pro X Gaming PC', quantity: 1, price: 1799.99 }] },
  { id: 'ORD-002', createdAt: '2024-01-28', status: 'shipped', total: 129.99, items: [{ name: 'Mechanical Gaming Keyboard', quantity: 1, price: 129.99 }] },
  { id: 'ORD-003', createdAt: '2024-02-05', status: 'processing', total: 259.98, items: [{ name: 'Gaming Mouse', quantity: 2, price: 129.99 }] },
];

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getAll()
      .then((res) => setOrders(res.data || []))
      .catch(() => setOrders(DEMO_ORDERS))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">
      <h1 className="text-3xl font-gaming font-bold text-white mb-8">
        Order <span style={{ color: '#b537f2' }}>History</span>
      </h1>

      {orders.length === 0 ? (
        <div className="text-center py-16">
          <FiPackage className="mx-auto text-6xl mb-4 opacity-30" style={{ color: '#b537f2' }} />
          <h2 className="text-xl font-bold text-white mb-2">No orders yet</h2>
          <p className="text-gray-400 mb-6">Start shopping to see your orders here</p>
          <Link to="/products" className="btn-neon-purple px-8 py-3 inline-block">
            Shop Now
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => {
            const statusStyle = STATUS_STYLES[order.status] || { label: order.status, color: '#fff' };
            return (
              <div key={order.id} className="gaming-card p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-bold text-white">{order.id}</h3>
                    <p className="text-gray-400 text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className="text-sm font-bold px-3 py-1 rounded-full"
                      style={{ color: statusStyle.color, backgroundColor: `${statusStyle.color}22` }}
                    >
                      {statusStyle.label}
                    </span>
                    <span className="font-bold text-white">${order.total.toFixed(2)}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-gray-300">{item.name} × {item.quantity}</span>
                      <span className="text-gray-400">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;

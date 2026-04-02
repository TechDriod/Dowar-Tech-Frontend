import React from 'react';
import { Link } from 'react-router-dom';
import { BsLightningChargeFill } from 'react-icons/bs';
import { FiGithub, FiTwitter, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    Shop: [
      { label: 'Gaming PCs', to: '/products?category=gaming-pc' },
      { label: 'Components', to: '/products?category=components' },
      { label: 'Peripherals', to: '/products?category=peripherals' },
    ],
    Account: [
      { label: 'My Profile', to: '/profile' },
      { label: 'Order History', to: '/order-history' },
      { label: 'Shopping Cart', to: '/cart' },
    ],
    Support: [
      { label: 'FAQ', to: '#' },
      { label: 'Contact Us', to: '#' },
      { label: 'Return Policy', to: '#' },
    ],
  };

  return (
    <footer className="border-t mt-auto" style={{ backgroundColor: '#12121a', borderColor: 'rgba(181,55,242,0.3)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2 font-gaming font-bold text-xl mb-4">
              <BsLightningChargeFill style={{ color: '#b537f2' }} />
              <span style={{ color: '#b537f2' }}>DOWAR</span>
              <span className="text-white">TECH</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Premium gaming PCs and components for the serious gamer. Level up your setup today.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><FiGithub /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><FiTwitter /></a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors"><FiInstagram /></a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h3 className="font-semibold text-white mb-4" style={{ color: '#b537f2' }}>{section}</h3>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderColor: 'rgba(181,55,242,0.2)' }}>
          <p className="text-gray-400 text-sm">
            © {currentYear} Dowar Tech. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with ⚡ for gamers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

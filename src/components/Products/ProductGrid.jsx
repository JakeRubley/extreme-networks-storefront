import { Link } from 'react-router-dom';
import { products } from '../../data/products';
import ProductCard from './ProductCard';

const ProductGrid = () => {
  const allSwitches = products.switches.slice(0, 4);
  const allAPs = products.accessPoints.slice(0, 4);
  const allIndustrial = products.industrial.slice(0, 4);

  const categories = [
    {
      id: 'switches',
      title: 'Network Switches',
      description: 'Enterprise-grade switching for edge to data center',
      link: '/switches',
      color: 'purple',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      products: allSwitches,
    },
    {
      id: 'access-points',
      title: 'Access Points',
      description: 'Wi-Fi 6E and Wi-Fi 7 wireless solutions',
      link: '/access-points',
      color: 'cyan',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
        </svg>
      ),
      products: allAPs,
    },
    {
      id: 'industrial',
      title: 'Industrial Solutions',
      description: 'Rugged switches for harsh environments',
      link: '/industrial',
      color: 'orange',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      products: allIndustrial,
    },
  ];

  const colorMap = {
    purple: {
      bg: 'bg-purple-50',
      iconBg: 'bg-purple-600',
      text: 'text-purple-600',
      hover: 'hover:text-purple-700',
    },
    cyan: {
      bg: 'bg-cyan-50',
      iconBg: 'bg-cyan-600',
      text: 'text-cyan-600',
      hover: 'hover:text-cyan-700',
    },
    orange: {
      bg: 'bg-orange-50',
      iconBg: 'bg-orange-600',
      text: 'text-orange-600',
      hover: 'hover:text-orange-700',
    },
  };

  return (
    <div className="bg-white">
      {/* Quick Category Cards */}
      <section className="max-w-[1500px] mx-auto px-4 py-10">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[
            { name: 'Edge Switches', link: '/switches', image: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2' },
            { name: 'Access Points', link: '/access-points', image: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/0ea3e61a66d54d848f8c883a903d33fb?v=2c6c7e58' },
            { name: 'Industrial', link: '/industrial', image: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6b3cc351ac7c4abd9f95714a66c95ed0?v=f90fe8b3' },
            { name: 'Cloud Management', link: '/cloud', image: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/66988727d6ca43ab98c82354e38e017b?v=e45b0468' },
            { name: 'For Business', link: '/business', image: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/ff8f7147816c47069726695a9b0aca51?v=c21eba9e' },
          ].map((category) => (
            <Link
              key={category.name}
              to={category.link}
              className="group block bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden bg-white p-4">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-3 text-center border-t border-gray-100">
                <h3 className="text-sm font-medium text-gray-900 group-hover:text-purple-700 transition-colors">
                  {category.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Product Sections */}
      {categories.map((category) => {
        const colors = colorMap[category.color];
        return (
          <section key={category.id} className="border-t border-gray-100">
            <div className="max-w-[1500px] mx-auto px-4 py-10">
              {/* Section Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 ${colors.iconBg} rounded-lg flex items-center justify-center text-white`}>
                    {category.icon}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{category.title}</h2>
                    <p className="text-sm text-gray-500">{category.description}</p>
                  </div>
                </div>
                <Link
                  to={category.link}
                  className={`text-sm font-medium ${colors.text} ${colors.hover} flex items-center gap-1 group`}
                >
                  View all
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {category.products.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
};

export default ProductGrid;

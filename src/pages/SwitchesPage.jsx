import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/Products/ProductCard';

const SwitchesPage = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [filterSubcategory, setFilterSubcategory] = useState('all');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  const allSwitches = products.switches;

  const filteredProducts = filterSubcategory === 'all'
    ? allSwitches
    : allSwitches.filter(p => p.subcategory === filterSubcategory);

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.businessPrice - b.businessPrice;
      case 'price-high': return b.businessPrice - a.businessPrice;
      case 'rating': return b.rating - a.rating;
      case 'newest': return b.isNew ? 1 : -1;
      default: return 0;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4 py-2">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#c45500] hover:underline">Extreme Networks</Link>
            <span>/</span>
            <span className="text-gray-900">Network Switches</span>
          </nav>
        </div>
      </div>

      {/* Interactive Category Hero */}
      <div
        className="relative min-h-[70vh] bg-[#0a0a0f] overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <img
            src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/ff8f7147816c47069726695a9b0aca51?v=c21eba9e"
            alt="Network Fabric"
            className="w-full h-full object-cover opacity-20 scale-110"
            style={{
              transform: `scale(1.1) translate(${mousePosition.x * 20}px, ${mousePosition.y * 20}px)`,
              transition: 'transform 0.8s ease-out',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/70 to-[#0a0a0f]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/80" />
        </div>

        {/* Animated gradient orbs */}
        <div
          className="absolute w-[600px] h-[600px] rounded-full opacity-30 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(93,43,145,0.4) 0%, transparent 70%)',
            left: `${30 + mousePosition.x * 20}%`,
            top: `${20 + mousePosition.y * 20}%`,
            transform: 'translate(-50%, -50%)',
            transition: 'left 0.8s ease-out, top 0.8s ease-out',
            filter: 'blur(60px)',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-20 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.5) 0%, transparent 70%)',
            right: `${20 - mousePosition.x * 15}%`,
            bottom: `${30 - mousePosition.y * 15}%`,
            transform: 'translate(50%, 50%)',
            transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            filter: 'blur(50px)',
          }}
        />

        {/* Circuit pattern overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="switchCircuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <line x1="0" y1="50" x2="100" y2="50" stroke="#5D2B91" strokeWidth="0.5" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="#5D2B91" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="3" fill="#5D2B91" />
              <circle cx="0" cy="50" r="2" fill="#06B6D4" />
              <circle cx="100" cy="50" r="2" fill="#06B6D4" />
              <circle cx="50" cy="0" r="2" fill="#06B6D4" />
              <circle cx="50" cy="100" r="2" fill="#06B6D4" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#switchCircuit)" />
        </svg>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.3 + Math.random() * 0.4,
                animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className={`relative max-w-[1500px] mx-auto px-4 py-20 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[50vh]">
            <div className="z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 backdrop-blur-xl rounded-full mb-8 border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">Enterprise Networking</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight">
                Network
                <span className="block bg-gradient-to-r from-purple-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  Switches
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-10 max-w-xl font-light leading-relaxed">
                Enterprise-grade switches for edge, aggregation, and data center deployments.
                Cloud-managed with ExtremeCloud IQ for unified operations.
              </p>

              {/* Series tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {['X435 Series', 'X440-G2', '5520 Series', '5420 Series'].map((series, index) => (
                  <span
                    key={series}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-white/10 hover:border-purple-500/30 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {series}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8">
                {[
                  { value: '9', label: 'Products' },
                  { value: '128', label: 'Gbps Max' },
                  { value: '90W', label: 'PoE++' },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-light text-white">{stat.value}</div>
                    <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Product Display */}
            <div className="hidden lg:block relative">
              <div
                className="relative"
                style={{
                  transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
                  transition: 'transform 0.6s ease-out',
                }}
              >
                {/* Glowing backdrop */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 via-cyan-500/10 to-purple-500/20 rounded-3xl blur-3xl" />

                {/* Main switch image */}
                <img
                  src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6b3cc351ac7c4abd9f95714a66c95ed0?v=f90fe8b3"
                  alt="Extreme Networks Switch"
                  className="relative w-full max-w-md mx-auto object-contain drop-shadow-[0_0_80px_rgba(93,43,145,0.3)]"
                  style={{ animation: 'float 6s ease-in-out infinite' }}
                />

                {/* Orbiting elements */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div
                    className="w-[400px] h-[400px] border border-white/5 rounded-full"
                    style={{ animation: 'spin 30s linear infinite' }}
                  >
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-purple-500 rounded-full shadow-[0_0_20px_rgba(147,51,234,0.8)]" />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.8)]" />
                  </div>
                </div>

                {/* Floating spec cards */}
                <div
                  className="absolute -right-4 top-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Switching Capacity</div>
                  <div className="text-xl font-light text-cyan-400">880 Gbps</div>
                </div>

                <div
                  className="absolute -left-4 bottom-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">PoE Budget</div>
                  <div className="text-xl font-light text-purple-400">90W/port</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      {/* Filters & Sort Bar */}
      <div className="sticky top-[72px] z-40 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Left: Results count & Filters */}
            <div className="flex items-center gap-6">
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-900">{sortedProducts.length}</span> products
              </p>
              <div className="h-5 w-px bg-gray-200" />
              <div className="flex items-center gap-1">
                {[
                  { key: 'all', label: 'All' },
                  { key: 'edge', label: 'Edge' },
                  { key: 'universal', label: 'Universal' },
                  { key: 'aggregation', label: 'Aggregation' },
                ].map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setFilterSubcategory(filter.key)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      filterSubcategory === filter.key
                        ? 'bg-purple-100 text-purple-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Sort */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-gray-50 border-0 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/20 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="bg-gray-50/50">
        <div className="max-w-[1500px] mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {sortedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-[1500px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Compare Switch Models</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full bg-white">
              <thead>
                <tr className="bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Model</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Ports</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Uplinks</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">PoE Budget</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Switching</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {allSwitches.slice(0, 6).map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-purple-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-16 h-12 object-contain" />
                        <div>
                          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2">
                            {product.name}
                          </a>
                          <div className="flex items-center gap-1 mt-1">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-[#ff9900]' : 'text-gray-300'}`}>★</span>
                            ))}
                            <span className="text-xs text-gray-500">({product.reviews})</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.ports || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.uplinks || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.poebudget || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.switching || 'N/A'}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="text-lg font-bold text-gray-900">${product.businessPrice?.toLocaleString()}</div>
                      {product.listPrice && (
                        <div className="text-xs text-gray-500 line-through">${product.listPrice?.toLocaleString()}</div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={product.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-4 py-2 bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] rounded-lg text-sm font-medium text-gray-900 hover:from-[#f5d78e] hover:to-[#eeb933] transition-colors whitespace-nowrap"
                      >
                        View on Amazon
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-[1500px] mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose Extreme Networks Switches</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Cloud-Managed',
              desc: 'ExtremeCloud IQ provides unified management, AI-driven insights, and zero-touch provisioning across your entire network.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              ),
            },
            {
              title: 'Enterprise Security',
              desc: 'Role-based access control, network segmentation, and advanced threat protection built into every switch.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
            },
            {
              title: 'Flexible Deployment',
              desc: 'From compact edge switches to high-density data center solutions, scale your network as your business grows.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              ),
            },
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#5D2B91] to-indigo-600 rounded-2xl text-white mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SwitchesPage;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/Products/ProductCard';

const AccessPointsPage = () => {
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

  const allAPs = products.accessPoints;

  const filteredProducts = filterSubcategory === 'all'
    ? allAPs
    : allAPs.filter(p => p.subcategory === filterSubcategory);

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
            <span className="text-gray-900">Access Points</span>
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
            src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/3e1d93b5453d4a8f8703636a08eaef92?v=f92efe0c"
            alt="Wireless Access"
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
            background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)',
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
            background: 'radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)',
            right: `${20 - mousePosition.x * 15}%`,
            bottom: `${30 - mousePosition.y * 15}%`,
            transform: 'translate(50%, 50%)',
            transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            filter: 'blur(50px)',
          }}
        />

        {/* Wi-Fi wave pattern */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="absolute border border-cyan-400 rounded-full"
              style={{
                width: `${200 + i * 150}px`,
                height: `${200 + i * 150}px`,
                animation: `pulse ${2 + i * 0.5}s ease-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            />
          ))}
        </div>

        {/* Floating signal dots */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-400 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.5,
                animation: `pulse ${2 + Math.random() * 3}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 3}s`,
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
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">Wireless Excellence</span>
                <div className="h-4 w-px bg-white/20" />
                <span className="text-xs text-cyan-400 font-semibold">Wi-Fi 7 Ready</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight">
                Access
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  Points
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-10 max-w-xl font-light leading-relaxed">
                Industry-leading Wi-Fi 6E and Wi-Fi 7 access points delivering unmatched
                performance, security, and cloud management capabilities.
              </p>

              {/* Wi-Fi generation tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {[
                  { name: 'Wi-Fi 7', highlight: true },
                  { name: 'Wi-Fi 6E', highlight: false },
                  { name: 'Wi-Fi 6', highlight: false },
                  { name: 'Outdoor', highlight: false },
                ].map((wifi, index) => (
                  <span
                    key={wifi.name}
                    className={`px-4 py-2 rounded-full text-sm transition-all duration-300 cursor-default ${
                      wifi.highlight
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/40 text-cyan-300'
                        : 'bg-white/5 border border-white/10 text-white/70 hover:bg-white/10 hover:border-cyan-500/30'
                    }`}
                  >
                    {wifi.name}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8">
                {[
                  { value: '10+', label: 'Products' },
                  { value: '10', label: 'Gbps Speed' },
                  { value: '1024', label: 'Max Clients' },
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
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/10 to-cyan-500/20 rounded-full blur-3xl" />

                {/* Main AP image */}
                <img
                  src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/0ea3e61a66d54d848f8c883a903d33fb?v=2c6c7e58"
                  alt="Extreme Networks Access Point"
                  className="relative w-72 h-72 mx-auto object-contain drop-shadow-[0_0_80px_rgba(6,182,212,0.4)]"
                  style={{ animation: 'float 6s ease-in-out infinite' }}
                />

                {/* Wi-Fi signal waves */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-cyan-400/30 rounded-full"
                      style={{
                        width: `${180 + i * 100}px`,
                        height: `${180 + i * 100}px`,
                        animation: `wifiWave ${1.5 + i * 0.3}s ease-out infinite`,
                        animationDelay: `${i * 0.2}s`,
                      }}
                    />
                  ))}
                </div>

                {/* Floating spec cards */}
                <div
                  className="absolute -right-8 top-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Max Speed</div>
                  <div className="text-xl font-light text-cyan-400">10+ Gbps</div>
                </div>

                <div
                  className="absolute -left-8 bottom-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Technology</div>
                  <div className="text-xl font-light text-blue-400">Tri-Band</div>
                </div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 -bottom-4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl px-5 py-3 border border-white/10"
                  style={{
                    transform: `translateX(-50%) translateY(${mousePosition.y * 10}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-sm text-white/70">ExtremeCloud IQ Ready</span>
                  </div>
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
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
          100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
        }
        @keyframes wifiWave {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.6; }
          100% { transform: translate(-50%, -50%) scale(1.3); opacity: 0; }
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
                  { key: 'wifi7', label: 'Wi-Fi 7' },
                  { key: 'wifi6e', label: 'Wi-Fi 6E' },
                  { key: 'wifi6', label: 'Wi-Fi 6' },
                  { key: 'outdoor', label: 'Outdoor' },
                ].map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setFilterSubcategory(filter.key)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      filterSubcategory === filter.key
                        ? 'bg-cyan-100 text-cyan-700'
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
                className="bg-gray-50 border-0 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 cursor-pointer"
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
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Compare Access Points</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full bg-white">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Model</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Bands</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Max Speed</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">MIMO</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Max Clients</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {allAPs.slice(0, 6).map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-16 h-12 object-contain" />
                        <div>
                          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2">
                            {product.name}
                          </a>
                          {product.isNew && <span className="ml-2 text-xs bg-red-500 text-white px-2 py-0.5 rounded">NEW</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.bands || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center font-medium text-emerald-600">{product.specs?.speed || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.mimo || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.clients || 'N/A'}</td>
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
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Why Choose Extreme Networks Access Points</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Wi-Fi 7 Ready',
              desc: 'Next-generation wireless technology with 10+ Gbps speeds, lower latency, and support for more simultaneous devices.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              ),
            },
            {
              title: 'ExtremeCloud IQ',
              desc: 'AI-powered cloud management with automated optimization, anomaly detection, and zero-touch provisioning.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              ),
            },
            {
              title: 'Enterprise Security',
              desc: 'WPA3 security, network segmentation, and comprehensive threat protection built into every access point.',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
            },
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl text-white mb-4">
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

export default AccessPointsPage;

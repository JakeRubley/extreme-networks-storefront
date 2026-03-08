import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/Products/ProductCard';

const IndustrialPage = () => {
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

  const allIndustrial = products.industrial;

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4 py-2">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#c45500] hover:underline">Extreme Networks</Link>
            <span>/</span>
            <span className="text-gray-900">Industrial Solutions</span>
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
            src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/f270442c6595488db1bf0295c306a855?v=a7cf45cc"
            alt="Manufacturing"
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
            background: 'radial-gradient(circle, rgba(249,115,22,0.4) 0%, transparent 70%)',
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
            background: 'radial-gradient(circle, rgba(239,68,68,0.5) 0%, transparent 70%)',
            right: `${20 - mousePosition.x * 15}%`,
            bottom: `${30 - mousePosition.y * 15}%`,
            transform: 'translate(50%, 50%)',
            transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            filter: 'blur(50px)',
          }}
        />

        {/* Industrial grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="industrialGrid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <rect width="60" height="60" fill="none" stroke="#f97316" strokeWidth="0.5" />
              <circle cx="0" cy="0" r="2" fill="#f97316" />
              <circle cx="60" cy="0" r="2" fill="#f97316" />
              <circle cx="0" cy="60" r="2" fill="#f97316" />
              <circle cx="60" cy="60" r="2" fill="#f97316" />
              <circle cx="30" cy="30" r="1" fill="#ef4444" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#industrialGrid)" />
        </svg>

        {/* Animated warning stripes */}
        <div className="absolute bottom-0 left-0 right-0 h-2 overflow-hidden">
          <div
            className="h-full w-[200%]"
            style={{
              background: 'repeating-linear-gradient(90deg, #f97316 0px, #f97316 20px, #0a0a0f 20px, #0a0a0f 40px)',
              animation: 'slideStripes 2s linear infinite',
            }}
          />
        </div>

        {/* Content */}
        <div className={`relative max-w-[1500px] mx-auto px-4 py-20 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[50vh]">
            <div className="z-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 backdrop-blur-xl rounded-full mb-8 border border-orange-500/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">Ruggedized Solutions</span>
                <div className="h-4 w-px bg-white/20" />
                <span className="text-xs text-orange-400 font-semibold">IP30 Rated</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight">
                Industrial
                <span className="block bg-gradient-to-r from-orange-400 via-red-400 to-orange-400 bg-clip-text text-transparent">
                  Solutions
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-10 max-w-xl font-light leading-relaxed">
                Ruggedized networking equipment designed for harsh environments.
                Extended temperature range for manufacturing, outdoor, and industrial IoT deployments.
              </p>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {[
                  { name: 'ISW Series', icon: '▣' },
                  { name: 'DIN Rail Mount', icon: '⊟' },
                  { name: 'IP30 Rated', icon: '◉' },
                  { name: '-40°C to 75°C', icon: '◊' },
                ].map((feature, index) => (
                  <span
                    key={feature.name}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-orange-500/10 hover:border-orange-500/30 transition-all duration-300 cursor-default flex items-center gap-2"
                  >
                    <span className="text-orange-400">{feature.icon}</span>
                    {feature.name}
                  </span>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-8">
                {[
                  { value: '-40°', label: 'Min Temp' },
                  { value: '75°C', label: 'Max Temp' },
                  { value: 'IP30', label: 'Rating' },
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
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 via-red-500/10 to-orange-500/20 rounded-3xl blur-3xl" />

                {/* Main switch image */}
                <img
                  src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6b3cc351ac7c4abd9f95714a66c95ed0?v=f90fe8b3"
                  alt="Industrial Switch"
                  className="relative w-full max-w-sm mx-auto object-contain drop-shadow-[0_0_80px_rgba(249,115,22,0.3)]"
                  style={{ animation: 'float 6s ease-in-out infinite' }}
                />

                {/* Heat indicators */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-[350px] h-[350px] border border-orange-500/20 rounded-lg rotate-45" style={{ animation: 'pulse 3s ease-in-out infinite' }} />
                  <div className="absolute w-[300px] h-[300px] border border-red-500/20 rounded-lg rotate-45" style={{ animation: 'pulse 3s ease-in-out infinite', animationDelay: '0.5s' }} />
                </div>

                {/* Floating spec cards */}
                <div
                  className="absolute -right-4 top-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-orange-500/20"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Temperature</div>
                  <div className="text-xl font-light text-orange-400">-40° to 75°C</div>
                </div>

                <div
                  className="absolute -left-4 bottom-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-orange-500/20"
                  style={{
                    transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Protection</div>
                  <div className="text-xl font-light text-red-400">IP30 Rated</div>
                </div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl px-5 py-3 border border-orange-500/20"
                  style={{
                    transform: `translateX(-50%) translateY(${mousePosition.y * 10}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-sm text-white/70">Fanless Operation</span>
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
          0%, 100% { opacity: 0.2; transform: rotate(45deg) scale(1); }
          50% { opacity: 0.4; transform: rotate(45deg) scale(1.05); }
        }
        @keyframes slideStripes {
          from { transform: translateX(0); }
          to { transform: translateX(-40px); }
        }
      `}</style>

      {/* Section Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-6">
              <h2 className="text-lg font-semibold text-gray-900">Industrial Switches</h2>
              <div className="h-5 w-px bg-gray-200" />
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-gray-900">{allIndustrial.length}</span> products
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 bg-orange-100 text-orange-700 px-2 py-1 rounded-lg font-medium">
                IP67 Rated
              </span>
              <span className="text-xs text-gray-500 bg-orange-100 text-orange-700 px-2 py-1 rounded-lg font-medium">
                -40°C to +75°C
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="bg-gray-50/50">
        <div className="max-w-[1500px] mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {allIndustrial.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Specs Comparison */}
      <div className="bg-gray-50 py-12">
        <div className="max-w-[1500px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Industrial Switch Specifications</h2>
          <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm">
            <table className="w-full bg-white">
              <thead>
                <tr className="bg-gradient-to-r from-orange-50 to-red-50 border-b border-gray-200">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-900">Model</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Ports</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Uplinks</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Temperature</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">IP Rating</th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-900">Price</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody>
                {allIndustrial.map((product) => (
                  <tr key={product.id} className="border-b border-gray-100 hover:bg-orange-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img src={product.image} alt={product.name} className="w-16 h-12 object-contain" />
                        <div>
                          <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-[#007185] hover:text-[#c45500] hover:underline line-clamp-2">
                            {product.name}
                          </a>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.ports || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.uplinks || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center font-medium text-orange-600">{product.specs?.temperature || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-center text-gray-600">{product.specs?.rating || 'N/A'}</td>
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

      {/* Features */}
      <div className="max-w-[1500px] mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Built for Harsh Environments</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: 'Wide Temperature',
              desc: '-40°C to 75°C operating range',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              ),
            },
            {
              title: 'DIN Rail Mount',
              desc: 'Easy installation in industrial cabinets',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              ),
            },
            {
              title: 'Fanless Design',
              desc: 'Silent operation with no moving parts',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ),
            },
            {
              title: 'Redundant Power',
              desc: 'Dual power input for reliability',
              icon: (
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              ),
            },
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl text-white mb-4">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Use Cases */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#232f3e] py-16">
        <div className="max-w-[1500px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-8 text-center">Industry Applications</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Manufacturing', desc: 'Factory floor automation and process control networking' },
              { title: 'Transportation', desc: 'Rail, port, and logistics infrastructure connectivity' },
              { title: 'Energy & Utilities', desc: 'Smart grid, substation, and remote site networking' },
            ].map((useCase, index) => (
              <div key={index} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <h3 className="text-xl font-semibold text-white mb-2">{useCase.title}</h3>
                <p className="text-white/60">{useCase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustrialPage;

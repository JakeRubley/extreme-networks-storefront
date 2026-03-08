import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BusinessFeatures from '../components/Business/BusinessFeatures';

const BusinessPage = () => {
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

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4 py-2">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#c45500] hover:underline">Extreme Networks</Link>
            <span>/</span>
            <span className="text-gray-900">For Business</span>
          </nav>
        </div>
      </div>

      {/* Interactive Hero */}
      <div
        className="relative min-h-[70vh] bg-[#0a0a0f] overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <img
            src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/ff8f7147816c47069726695a9b0aca51?v=c21eba9e"
            alt="Business Solutions"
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
            background: 'radial-gradient(circle, rgba(245,158,11,0.4) 0%, transparent 70%)',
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
            background: 'radial-gradient(circle, rgba(93,43,145,0.5) 0%, transparent 70%)',
            right: `${20 - mousePosition.x * 15}%`,
            bottom: `${30 - mousePosition.y * 15}%`,
            transform: 'translate(50%, 50%)',
            transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            filter: 'blur(50px)',
          }}
        />

        {/* Business grid pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="businessGrid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <rect width="80" height="80" fill="none" stroke="#f59e0b" strokeWidth="0.3" />
              <circle cx="40" cy="40" r="2" fill="#f59e0b" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#businessGrid)" />
        </svg>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-amber-400"
              style={{
                width: `${4 + Math.random() * 4}px`,
                height: `${4 + Math.random() * 4}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.3,
                animation: `floatBusiness ${6 + Math.random() * 6}s ease-in-out infinite`,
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
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">Amazon Business</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight">
                For
                <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Business
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-10 max-w-xl font-light leading-relaxed">
                Unlock exclusive business pricing, volume discounts, and streamlined procurement
                tools designed for organizations of all sizes.
              </p>

              {/* Benefit tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {['Volume Pricing', 'Multi-User', 'Tax Exempt', 'Net Terms'].map((tag, index) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-white/10 hover:border-amber-500/30 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.amazon.com/business/register/org/landing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:from-amber-400 hover:to-orange-400 transition-all shadow-lg shadow-amber-500/25"
                >
                  Create Business Account
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <a
                  href="https://www.amazon.com/b?node=17386271011"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
                >
                  Learn About Amazon Business
                </a>
              </div>
            </div>

            {/* Interactive Business Visualization */}
            <div className="hidden lg:block relative">
              <div
                className="relative"
                style={{
                  transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
                  transition: 'transform 0.6s ease-out',
                }}
              >
                {/* Central building/business icon */}
                <div className="relative w-64 h-64 mx-auto">
                  {/* Glowing backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/30 via-orange-500/20 to-yellow-500/30 rounded-full blur-3xl" />

                  {/* Orbiting rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-80 h-80 border border-amber-500/20 rounded-full absolute"
                      style={{ animation: 'spin 25s linear infinite' }}
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-amber-400 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.8)]" />
                    </div>
                    <div
                      className="w-96 h-96 border border-purple-500/10 rounded-full absolute"
                      style={{ animation: 'spin 35s linear infinite reverse' }}
                    >
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_15px_rgba(147,51,234,0.8)]" />
                    </div>
                  </div>

                  {/* Business icon center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-xl rounded-3xl border border-white/10 flex items-center justify-center" style={{ animation: 'float 4s ease-in-out infinite' }}>
                      <svg className="w-16 h-16 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating benefit cards */}
                <div
                  className="absolute -right-8 top-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Volume Discount</div>
                  <div className="text-xl font-light text-amber-400">Up to 20%</div>
                </div>

                <div
                  className="absolute -left-8 bottom-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Payment Terms</div>
                  <div className="text-xl font-light text-purple-400">Net 30/60/90</div>
                </div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translateX(-50%) translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Free Shipping</div>
                  <div className="text-xl font-light text-orange-400">$500+</div>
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
        @keyframes floatBusiness {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-15px) translateX(8px); opacity: 0.4; }
          50% { transform: translateY(-8px) translateX(-8px); opacity: 0.3; }
          75% { transform: translateY(-20px) translateX(4px); opacity: 0.5; }
        }
      `}</style>

      {/* Business Benefits Component */}
      <BusinessFeatures />

      {/* Volume Pricing Example */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-[1500px] mx-auto px-4">
          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Volume Pricing Example</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            See how much you can save when ordering multiple units for your organization
          </p>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-[#5D2B91] to-indigo-600 px-6 py-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">X435-24P-4S Edge Switch</h3>
                  <p className="text-white/70 text-sm">24x 1GbE PoE+ ports with 4x SFP uplinks</p>
                </div>
                <img
                  src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2"
                  alt="X435 Switch"
                  className="h-16 w-auto object-contain hidden md:block"
                />
              </div>
              <div className="p-6">
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  {[
                    { qty: '1 unit', price: '$1,799', savings: '—', perUnit: '$1,799' },
                    { qty: '5+ units', price: '$8,546', savings: 'Save 10%', perUnit: '$1,709' },
                    { qty: '10+ units', price: '$16,142', savings: 'Save 15%', perUnit: '$1,614' },
                    { qty: '25+ units', price: '$37,980', savings: 'Save 20%', perUnit: '$1,519' },
                  ].map((tier, index) => (
                    <div
                      key={index}
                      className={`rounded-xl p-4 text-center ${
                        index === 3 ? 'bg-[#5D2B91]/10 border-2 border-[#5D2B91]/30' : 'bg-gray-50'
                      }`}
                    >
                      <div className="text-sm text-gray-600 mb-2">{tier.qty}</div>
                      <div className="text-xl font-bold text-gray-900 mb-1">{tier.perUnit}</div>
                      <div className="text-xs text-gray-500">per unit</div>
                      {tier.savings !== '—' && (
                        <div className="mt-2 text-sm font-medium text-emerald-600">{tier.savings}</div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    List Price: <span className="line-through">$2,099</span>
                  </div>
                  <a
                    href="https://www.amazon.com/dp/B08FBL99RM"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] rounded-lg text-sm font-medium text-gray-900 hover:from-[#f5d78e] hover:to-[#eeb933] transition-colors"
                  >
                    View on Amazon
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industries */}
      <div className="max-w-[1500px] mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Trusted Across Industries</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Organizations worldwide rely on Extreme Networks for their mission-critical connectivity
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: 'Education',
              desc: 'K-12 and higher education campuses',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/0ea3e61a66d54d848f8c883a903d33fb?v=2c6c7e58',
              product: 'AP5010 Access Points',
            },
            {
              title: 'Healthcare',
              desc: 'Hospitals and clinical networks',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2',
              product: 'X435 Edge Switches',
            },
            {
              title: 'Manufacturing',
              desc: 'Factory and industrial IoT',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6b3cc351ac7c4abd9f95714a66c95ed0?v=f90fe8b3',
              product: 'ISW Industrial Switches',
            },
            {
              title: 'Government',
              desc: 'State and local agencies',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/5fc7c8293d97440789935bc946732b89?v=7926bb54',
              product: '5420 Universal Switches',
            },
          ].map((industry, index) => (
            <div key={index} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="aspect-square bg-gray-50 p-6 flex items-center justify-center">
                <img
                  src={industry.hardware}
                  alt={industry.title}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 border-t border-gray-100">
                <p className="text-xs font-medium text-purple-600 mb-1">{industry.product}</p>
                <h3 className="font-semibold text-gray-900 mb-1">{industry.title}</h3>
                <p className="text-sm text-gray-600">{industry.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-gradient-to-r from-[#1a1a2e] to-[#232f3e] py-12">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/switches" className="group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-[#5D2B91] rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">Shop Switches</h3>
                <p className="text-sm text-white/60">Enterprise edge & aggregation</p>
              </div>
            </Link>
            <Link to="/access-points" className="group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">Shop Access Points</h3>
                <p className="text-sm text-white/60">Wi-Fi 6E & Wi-Fi 7</p>
              </div>
            </Link>
            <Link to="/industrial" className="group flex items-center gap-4 p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">Shop Industrial</h3>
                <p className="text-sm text-white/60">Ruggedized solutions</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BusinessPage;

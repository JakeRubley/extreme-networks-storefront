import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const CloudPage = () => {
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
            <span className="text-gray-900">Cloud Management</span>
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
            src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/66988727d6ca43ab98c82354e38e017b?v=e45b0468"
            alt="Cloud Management"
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
            background: 'radial-gradient(circle, rgba(93,43,145,0.5) 0%, transparent 70%)',
            right: `${20 - mousePosition.x * 15}%`,
            bottom: `${30 - mousePosition.y * 15}%`,
            transform: 'translate(50%, 50%)',
            transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
            filter: 'blur(50px)',
          }}
        />

        {/* Cloud nodes pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id="cloudNodes" x="0" y="0" width="120" height="120" patternUnits="userSpaceOnUse">
              <circle cx="60" cy="60" r="2" fill="#06B6D4" />
              <circle cx="0" cy="0" r="1.5" fill="#5D2B91" />
              <circle cx="120" cy="0" r="1.5" fill="#5D2B91" />
              <circle cx="0" cy="120" r="1.5" fill="#5D2B91" />
              <circle cx="120" cy="120" r="1.5" fill="#5D2B91" />
              <line x1="60" y1="60" x2="0" y2="0" stroke="#06B6D4" strokeWidth="0.3" opacity="0.5" />
              <line x1="60" y1="60" x2="120" y2="0" stroke="#06B6D4" strokeWidth="0.3" opacity="0.5" />
              <line x1="60" y1="60" x2="0" y2="120" stroke="#06B6D4" strokeWidth="0.3" opacity="0.5" />
              <line x1="60" y1="60" x2="120" y2="120" stroke="#06B6D4" strokeWidth="0.3" opacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cloudNodes)" />
        </svg>

        {/* Floating cloud particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-cyan-400"
              style={{
                width: `${4 + Math.random() * 6}px`,
                height: `${4 + Math.random() * 6}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: 0.2 + Math.random() * 0.3,
                animation: `floatCloud ${8 + Math.random() * 8}s ease-in-out infinite`,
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
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">Cloud-Native Platform</span>
              </div>

              {/* Title */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extralight text-white mb-6 tracking-tight">
                Extreme
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Cloud IQ
                </span>
              </h1>

              <p className="text-lg md:text-xl text-white/50 mb-10 max-w-xl font-light leading-relaxed">
                Unified cloud management platform with AI-driven insights, automated optimization,
                and zero-touch provisioning for your entire network.
              </p>

              {/* Feature tags */}
              <div className="flex flex-wrap gap-3 mb-10">
                {['AI Analytics', 'Zero-Touch', 'Multi-Cloud', 'SD-WAN'].map((tag, index) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/70 hover:bg-white/10 hover:border-cyan-500/30 transition-all duration-300 cursor-default"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://www.extremenetworks.com/extremecloud-iq/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg font-medium hover:from-cyan-400 hover:to-blue-400 transition-all shadow-lg shadow-cyan-500/25"
                >
                  Learn More
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>
                <a
                  href="https://www.extremenetworks.com/start-trial/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 text-white rounded-lg font-medium hover:bg-white/10 transition-colors"
                >
                  Start Free Trial
                </a>
              </div>
            </div>

            {/* Interactive Cloud Visualization */}
            <div className="hidden lg:block relative">
              <div
                className="relative"
                style={{
                  transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px)`,
                  transition: 'transform 0.6s ease-out',
                }}
              >
                {/* Central cloud icon */}
                <div className="relative w-64 h-64 mx-auto">
                  {/* Glowing backdrop */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-blue-500/20 to-purple-500/30 rounded-full blur-3xl" />

                  {/* Orbiting rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-80 h-80 border border-cyan-500/20 rounded-full absolute"
                      style={{ animation: 'spin 25s linear infinite' }}
                    >
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_20px_rgba(6,182,212,0.8)]" />
                    </div>
                    <div
                      className="w-96 h-96 border border-purple-500/10 rounded-full absolute"
                      style={{ animation: 'spin 35s linear infinite reverse' }}
                    >
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_15px_rgba(147,51,234,0.8)]" />
                    </div>
                  </div>

                  {/* Cloud icon center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-xl rounded-3xl border border-white/10 flex items-center justify-center" style={{ animation: 'float 4s ease-in-out infinite' }}>
                      <svg className="w-16 h-16 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Floating stat cards */}
                <div
                  className="absolute -right-8 top-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Devices Managed</div>
                  <div className="text-xl font-light text-cyan-400">5M+</div>
                </div>

                <div
                  className="absolute -left-8 bottom-1/4 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translate(${mousePosition.x * -15}px, ${mousePosition.y * -15}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">Platform Uptime</div>
                  <div className="text-xl font-light text-purple-400">99.99%</div>
                </div>

                <div
                  className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-[#0a0a0f]/80 backdrop-blur-xl rounded-xl p-4 border border-white/10"
                  style={{
                    transform: `translateX(-50%) translate(${mousePosition.x * 10}px, ${mousePosition.y * 10}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="text-xs text-white/50 uppercase tracking-wider mb-1">AI Insights</div>
                  <div className="text-xl font-light text-blue-400">Real-time</div>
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
        @keyframes floatCloud {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.2; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.4; }
          50% { transform: translateY(-10px) translateX(-10px); opacity: 0.3; }
          75% { transform: translateY(-30px) translateX(5px); opacity: 0.5; }
        }
      `}</style>

      {/* Features Grid */}
      <div className="max-w-[1500px] mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Unified Network Management</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          Manage wired, wireless, and SD-WAN infrastructure from a single cloud-native platform
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              title: 'AI-Powered Analytics',
              desc: 'Machine learning algorithms analyze network patterns to predict issues before they impact users and automatically optimize performance.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/0ea3e61a66d54d848f8c883a903d33fb?v=2c6c7e58',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              ),
            },
            {
              title: 'Zero-Touch Provisioning',
              desc: 'Deploy new devices instantly with cloud-based configuration. No on-site expertise required for remote locations.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              title: 'Network Security',
              desc: 'Integrated security with policy enforcement, network segmentation, and threat detection across all network domains.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/5fc7c8293d97440789935bc946732b89?v=7926bb54',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              ),
            },
            {
              title: 'Wireless Optimization',
              desc: 'Automated RF optimization ensures the best Wi-Fi experience with intelligent channel and power management.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/0ea3e61a66d54d848f8c883a903d33fb?v=2c6c7e58',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                </svg>
              ),
            },
            {
              title: 'Wired Infrastructure',
              desc: 'Complete visibility and control over switches with automated VLAN configuration and cable diagnostics.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/6b3cc351ac7c4abd9f95714a66c95ed0?v=f90fe8b3',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              ),
            },
            {
              title: 'SD-WAN Integration',
              desc: 'Extend cloud management to branch connectivity with intelligent path selection and application-aware routing.',
              hardware: 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2',
              icon: (
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              ),
            },
          ].map((feature, index) => (
            <div key={index} className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="aspect-[4/3] bg-gray-50 p-6 flex items-center justify-center relative">
                <img
                  src={feature.hardware}
                  alt={feature.title}
                  className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center">
                  {feature.icon}
                </div>
              </div>
              <div className="p-6 border-t border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-[#5D2B91] to-indigo-600 py-16">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '5M+', label: 'Devices Managed' },
              { value: '50K+', label: 'Customer Networks' },
              { value: '99.99%', label: 'Platform Uptime' },
              { value: '60%', label: 'Reduced OpEx' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-4xl md:text-5xl font-light text-white mb-2">{stat.value}</div>
                <div className="text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing Tiers */}
      <div className="max-w-[1500px] mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">Subscription Options</h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          ExtremeCloud IQ licenses are included with qualifying hardware purchases
        </p>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              name: 'Pilot',
              desc: 'For evaluation and small deployments',
              features: ['Up to 10 devices', 'Basic analytics', 'Community support', '30-day data retention'],
              cta: 'Free',
              highlight: false,
            },
            {
              name: 'Navigator',
              desc: 'For growing organizations',
              features: ['Unlimited devices', 'Advanced analytics', 'Premium support', '1-year data retention', 'API access'],
              cta: 'Included with hardware',
              highlight: true,
            },
            {
              name: 'Copilot',
              desc: 'For enterprise deployments',
              features: ['All Navigator features', 'AI/ML optimization', 'Custom integrations', '3-year data retention', 'Dedicated support'],
              cta: 'Contact Sales',
              highlight: false,
            },
          ].map((tier, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                tier.highlight
                  ? 'bg-gradient-to-br from-[#5D2B91] to-indigo-600 text-white ring-4 ring-[#5D2B91]/20'
                  : 'bg-white border border-gray-200'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-white text-[#5D2B91] text-sm font-semibold rounded-full shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className={`text-xl font-bold mb-2 ${tier.highlight ? 'text-white' : 'text-gray-900'}`}>{tier.name}</h3>
              <p className={`text-sm mb-6 ${tier.highlight ? 'text-white/70' : 'text-gray-600'}`}>{tier.desc}</p>
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <svg className={`w-5 h-5 ${tier.highlight ? 'text-cyan-300' : 'text-emerald-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={tier.highlight ? 'text-white/90' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <div className={`text-lg font-semibold ${tier.highlight ? 'text-white' : 'text-gray-900'}`}>{tier.cta}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-[1500px] mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ready to simplify your network management?</h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Start your free trial today or contact our team to learn how ExtremeCloud IQ can transform your operations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.extremenetworks.com/start-trial/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] border border-[#a88734] rounded-lg font-medium text-gray-900 hover:from-[#f5d78e] hover:to-[#eeb933] transition-colors"
            >
              Start Free Trial
            </a>
            <Link
              to="/business"
              className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors"
            >
              View Business Benefits
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudPage;

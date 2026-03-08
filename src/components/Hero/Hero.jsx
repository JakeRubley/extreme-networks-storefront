import { useEffect, useState, useRef } from 'react';

// Hero slides data with premium imagery
const heroSlides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1920&h=1080&fit=crop',
    title: 'Enterprise Networking',
    subtitle: 'Solutions That Scale',
    highlight: 'Wi-Fi 7 Ready',
    description: 'Next-generation infrastructure for the modern enterprise',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1920&h=1080&fit=crop',
    title: 'Cloud-Managed',
    subtitle: 'Network Infrastructure',
    highlight: 'ExtremeCloud IQ',
    description: 'Unified management across your entire network fabric',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop',
    title: 'Intelligent Analytics',
    subtitle: 'AI-Driven Insights',
    highlight: 'AIOps Powered',
    description: 'Machine learning that optimizes network performance',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=1920&h=1080&fit=crop',
    title: 'Wireless Excellence',
    subtitle: 'Next-Gen Access Points',
    highlight: 'Wi-Fi 6E & 7',
    description: 'Industry-leading wireless performance and reliability',
  },
];

// Circuit Board Pattern Component
const CircuitBoardPattern = ({ className = '', opacity = 0.15 }) => {
  return (
    <svg className={`absolute inset-0 w-full h-full ${className}`} style={{ opacity }} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="circuitGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5D2B91" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#5D2B91" />
        </linearGradient>
        <pattern id="circuitPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
          {/* Horizontal lines */}
          <line x1="0" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="40" y1="20" x2="100" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="50" x2="60" y2="50" stroke="currentColor" strokeWidth="1" />
          <line x1="70" y1="50" x2="100" y2="50" stroke="currentColor" strokeWidth="1" />
          <line x1="0" y1="80" x2="45" y2="80" stroke="currentColor" strokeWidth="1" />
          <line x1="55" y1="80" x2="100" y2="80" stroke="currentColor" strokeWidth="1" />
          {/* Vertical lines */}
          <line x1="20" y1="0" x2="20" y2="35" stroke="currentColor" strokeWidth="1" />
          <line x1="20" y1="45" x2="20" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="50" y1="0" x2="50" y2="20" stroke="currentColor" strokeWidth="1" />
          <line x1="50" y1="30" x2="50" y2="70" stroke="currentColor" strokeWidth="1" />
          <line x1="50" y1="85" x2="50" y2="100" stroke="currentColor" strokeWidth="1" />
          <line x1="80" y1="0" x2="80" y2="50" stroke="currentColor" strokeWidth="1" />
          <line x1="80" y1="60" x2="80" y2="100" stroke="currentColor" strokeWidth="1" />
          {/* Connection nodes */}
          <circle cx="20" cy="20" r="3" fill="currentColor" />
          <circle cx="50" cy="50" r="4" fill="currentColor" />
          <circle cx="80" cy="80" r="3" fill="currentColor" />
          <circle cx="20" cy="80" r="2" fill="currentColor" />
          <circle cx="80" cy="20" r="2" fill="currentColor" />
          {/* Corner connectors */}
          <path d="M 30 20 L 40 20 L 40 30" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 60 50 L 70 50 L 70 60" fill="none" stroke="currentColor" strokeWidth="1" />
          <path d="M 45 80 L 55 80 L 55 90" fill="none" stroke="currentColor" strokeWidth="1" />
          {/* Small squares (chips) */}
          <rect x="35" y="35" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="65" y="15" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1" />
          <rect x="10" y="65" width="6" height="6" fill="none" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#circuitPattern)" className="text-purple-400" />
    </svg>
  );
};

// Large Stylized E Logo with Circuit Board
const CircuitBoardELogo = ({ className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full">
        <defs>
          <linearGradient id="eLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5D2B91" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <filter id="eGlow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
          <pattern id="eCircuitPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <line x1="0" y1="10" x2="20" y2="10" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
            <line x1="10" y1="0" x2="10" y2="20" stroke="rgba(255,255,255,0.3)" strokeWidth="0.5" />
            <circle cx="10" cy="10" r="1.5" fill="rgba(255,255,255,0.4)" />
          </pattern>
        </defs>

        {/* Background glow */}
        <circle cx="100" cy="100" r="90" fill="url(#eLogoGradient)" opacity="0.3" filter="url(#eGlow)" />

        {/* Main E shape */}
        <g filter="url(#eGlow)">
          <path
            d="M 50 30 L 50 170 L 65 185 L 65 170 L 65 30 L 65 15 L 50 30 Z"
            fill="url(#eLogoGradient)"
          />
          <path d="M 65 15 L 150 15 L 150 35 L 65 35 Z" fill="url(#eLogoGradient)" />
          <path d="M 65 85 L 130 85 L 130 105 L 65 105 Z" fill="url(#eLogoGradient)" />
          <path d="M 65 155 L 150 155 L 150 175 L 65 175 Z" fill="url(#eLogoGradient)" />
          <path d="M 150 15 L 165 30 L 150 30 Z" fill="url(#eLogoGradient)" />
          <path d="M 150 155 L 165 155 L 150 170 Z" fill="url(#eLogoGradient)" />
        </g>

        {/* Circuit pattern overlay on E */}
        <clipPath id="eClip">
          <path d="M 50 30 L 50 170 L 65 185 L 65 170 L 65 155 L 150 155 L 165 155 L 150 170 L 150 175 L 65 175 L 65 105 L 130 105 L 130 85 L 65 85 L 65 35 L 150 35 L 150 30 L 165 30 L 150 15 L 65 15 L 65 30 Z" />
        </clipPath>
        <rect width="200" height="200" fill="url(#eCircuitPattern)" clipPath="url(#eClip)" />

        {/* Glowing nodes on E */}
        <circle cx="65" cy="25" r="3" fill="#06B6D4" className="animate-pulse" />
        <circle cx="150" cy="25" r="2" fill="#06B6D4" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        <circle cx="130" cy="95" r="2" fill="#06B6D4" className="animate-pulse" style={{ animationDelay: '1s' }} />
        <circle cx="65" cy="165" r="3" fill="#06B6D4" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
        <circle cx="150" cy="165" r="2" fill="#06B6D4" className="animate-pulse" style={{ animationDelay: '2s' }} />
      </svg>
    </div>
  );
};

// Premium animated mesh background
const PremiumMeshBackground = ({ mousePosition }) => {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Sophisticated gradient orbs */}
      <div
        className="absolute w-[800px] h-[800px] rounded-full opacity-40"
        style={{
          background: 'radial-gradient(circle, rgba(139,92,246,0.3) 0%, transparent 70%)',
          left: `${20 + mousePosition.x * 10}%`,
          top: `${10 + mousePosition.y * 10}%`,
          transform: 'translate(-50%, -50%)',
          transition: 'left 0.8s ease-out, top 0.8s ease-out',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute w-[600px] h-[600px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.4) 0%, transparent 70%)',
          right: `${10 - mousePosition.x * 15}%`,
          bottom: `${20 - mousePosition.y * 15}%`,
          transform: 'translate(50%, 50%)',
          transition: 'right 0.8s ease-out, bottom 0.8s ease-out',
          filter: 'blur(60px)',
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)',
          left: '60%',
          top: '60%',
          transform: 'translate(-50%, -50%)',
          filter: 'blur(80px)',
          animation: 'pulse 8s ease-in-out infinite',
        }}
      />
    </div>
  );
};

// Sophisticated network visualization
const NetworkVisualization = () => {
  const nodes = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: 10 + (i % 5) * 20 + Math.random() * 10,
    y: 10 + Math.floor(i / 5) * 20 + Math.random() * 10,
    size: 3 + Math.random() * 3,
    delay: Math.random() * 3,
  }));

  return (
    <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="none">
      <defs>
        <linearGradient id="premiumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.8" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Connection lines */}
      {nodes.map((node, i) => {
        const connections = nodes.filter((_, j) => j !== i && Math.random() > 0.7).slice(0, 2);
        return connections.map((target, k) => (
          <line
            key={`${i}-${k}`}
            x1={`${node.x}%`}
            y1={`${node.y}%`}
            x2={`${target.x}%`}
            y2={`${target.y}%`}
            stroke="url(#premiumGradient)"
            strokeWidth="0.5"
            opacity="0.4"
            style={{
              animation: `pulse ${3 + Math.random() * 2}s ease-in-out ${node.delay}s infinite`,
            }}
          />
        ));
      })}

      {/* Nodes */}
      {nodes.map((node) => (
        <g key={node.id}>
          <circle
            cx={`${node.x}%`}
            cy={`${node.y}%`}
            r={node.size}
            fill="url(#premiumGradient)"
            filter="url(#glow)"
            style={{
              animation: `pulse ${4 + Math.random() * 2}s ease-in-out ${node.delay}s infinite`,
            }}
          />
        </g>
      ))}
    </svg>
  );
};

// Premium particle system
const PremiumParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    size: 1 + Math.random() * 2,
    left: Math.random() * 100,
    delay: Math.random() * 20,
    duration: 25 + Math.random() * 15,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-white"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            bottom: '-5px',
            opacity: 0.3,
            animation: `particleFloat ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
};

// Animated counter with premium styling
const AnimatedCounter = ({ end, suffix = '', duration = 2500 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.5 }
    );
    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime;
    const numericEnd = parseInt(end.replace(/[^0-9]/g, ''));
    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOut * numericEnd));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={countRef} className="tabular-nums font-light">
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Auto-rotate slides
  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    });
  };

  return (
    <section id="about" className="bg-[#0a0a0f]">
      {/* Main Hero */}
      <div
        className="relative min-h-[90vh] overflow-hidden"
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background Slides with Ken Burns effect */}
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-[2000ms] ease-out ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="absolute inset-0 scale-110"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transform: index === currentSlide
                  ? `scale(1.1) translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`
                  : 'scale(1.15)',
                transition: 'transform 0.8s ease-out, opacity 2s ease-out',
              }}
            />
          </div>
        ))}

        {/* Premium gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-[#0a0a0f]/60" />
        <div className="absolute inset-0 bg-[#5D2B91]/20" />

        {/* Circuit Board Pattern Overlay */}
        <CircuitBoardPattern opacity={0.08} />

        {/* Premium mesh background */}
        <PremiumMeshBackground mousePosition={mousePosition} />

        {/* Network visualization */}
        <NetworkVisualization />

        {/* Premium particles */}
        <PremiumParticles />

        {/* Large Circuit Board E Logo - positioned on the right */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 pointer-events-none"
          style={{
            transform: `translate(${20 + mousePosition.x * 30}%, -50%)`,
            transition: 'transform 1s ease-out',
          }}
        >
          <CircuitBoardELogo />
        </div>

        {/* Subtle vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(10,10,15,0.4)_100%)]" />

        {/* Content */}
        <div className={`relative max-w-[1500px] mx-auto px-6 lg:px-12 py-20 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            {/* Left Side */}
            <div className="text-white z-10">
              {/* Premium Logo */}
              <div className="mb-12">
                <svg className="h-16 md:h-20" viewBox="0 0 320 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g fill="white">
                    <path d="M0 8 L0 52 L8 60 L8 52 L8 8 L8 0 L0 8 Z" fillOpacity="0.9"/>
                    <path d="M8 0 L40 0 L40 8 L8 8 Z" fillOpacity="0.9"/>
                    <path d="M8 26 L32 26 L32 34 L8 34 Z" fillOpacity="0.9"/>
                    <path d="M8 52 L40 52 L40 60 L8 60 Z" fillOpacity="0.9"/>
                    <path d="M40 0 L48 8 L40 8 Z" fillOpacity="0.9"/>
                    <path d="M40 52 L48 52 L40 60 Z" fillOpacity="0.9"/>
                  </g>
                  <text x="60" y="38" fontFamily="Arial, sans-serif" fontSize="32" fontWeight="700" fill="white" fillOpacity="0.95">Extreme</text>
                  <text x="210" y="28" fontFamily="Arial, sans-serif" fontSize="10" fill="white" fillOpacity="0.7">®</text>
                  <text x="60" y="55" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="300" fill="white" fillOpacity="0.8">networks</text>
                </svg>
                <div className="mt-4 flex items-center gap-3">
                  <div className="h-px w-12 bg-gradient-to-r from-[#5D2B91] to-cyan-500" />
                  <span className="text-sm tracking-[0.2em] uppercase text-white/60 font-light">For Business</span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-white/5 backdrop-blur-xl rounded-full mb-8 border border-white/10">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
                <span className="text-sm font-medium tracking-wide text-white/90">{heroSlides[currentSlide].highlight}</span>
                <div className="h-4 w-px bg-white/20" />
                <span className="text-xs text-white/50 uppercase tracking-wider">Now Available</span>
              </div>

              {/* Dynamic Title */}
              <div className="overflow-hidden mb-6">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight leading-[0.9]">
                  <span
                    key={currentSlide}
                    className="block transform transition-all duration-700"
                    style={{
                      animation: 'slideUp 0.7s ease-out forwards',
                    }}
                  >
                    {heroSlides[currentSlide].title}
                  </span>
                </h1>
              </div>

              <div className="overflow-hidden mb-8">
                <h2
                  key={`sub-${currentSlide}`}
                  className="text-4xl md:text-5xl lg:text-6xl font-light bg-gradient-to-r from-cyan-300 via-purple-300 to-pink-300 bg-clip-text text-transparent"
                  style={{
                    animation: 'slideUp 0.7s ease-out 0.1s forwards',
                    opacity: 0,
                  }}
                >
                  {heroSlides[currentSlide].subtitle}
                </h2>
              </div>

              <p
                className="text-lg md:text-xl text-white/60 mb-10 max-w-xl font-light leading-relaxed"
                key={`desc-${currentSlide}`}
                style={{
                  animation: 'fadeIn 0.8s ease-out 0.2s forwards',
                  opacity: 0,
                }}
              >
                {heroSlides[currentSlide].description}
              </p>

              {/* Premium CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-12">
                <a
                  href="#switches"
                  className="group relative px-8 py-4 bg-white text-[#0a0a0f] font-medium rounded-full overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Shop All Products
                    <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute inset-0 flex items-center justify-center gap-3 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
                    Shop All Products
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                </a>
                <button className="group px-8 py-4 border border-white/20 text-white font-medium rounded-full transition-all duration-500 hover:border-white/40 hover:bg-white/5 backdrop-blur-sm flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <svg className="w-4 h-4 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                  Watch Demo
                </button>
              </div>

              {/* Premium Slide Indicators */}
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  {heroSlides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentSlide(index)}
                      className="group relative h-1 rounded-full overflow-hidden transition-all duration-500"
                      style={{ width: index === currentSlide ? '48px' : '24px' }}
                    >
                      <div className="absolute inset-0 bg-white/20" />
                      <div
                        className={`absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 transition-transform duration-500 origin-left ${
                          index === currentSlide ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <div className="h-4 w-px bg-white/20" />
                <span className="text-white/40 text-sm font-light tracking-wider">
                  {String(currentSlide + 1).padStart(2, '0')}
                  <span className="mx-2 text-white/20">/</span>
                  {String(heroSlides.length).padStart(2, '0')}
                </span>
              </div>
            </div>

            {/* Right Side - Solution Showcase */}
            <div className="hidden lg:block relative z-10">
              <div
                className="relative"
                style={{
                  transform: `translate(${mousePosition.x * -10}px, ${mousePosition.y * -10}px)`,
                  transition: 'transform 0.6s ease-out',
                }}
              >
                {/* Main Solution Cards Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Network Fabric Card */}
                  <div
                    className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all duration-500 hover:bg-white/[0.06]"
                    style={{
                      transform: `translate(${mousePosition.x * 5}px, ${mousePosition.y * 5}px)`,
                      transition: 'transform 0.5s ease-out',
                    }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/ff8f7147816c47069726695a9b0aca51?v=c21eba9e"
                        alt="Network Fabric"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-white font-medium mb-1">Network Fabric</h4>
                      <p className="text-white/50 text-xs">Automation & resilience</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5D2B91]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Network Security Card */}
                  <div
                    className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/30 transition-all duration-500 hover:bg-white/[0.06]"
                    style={{
                      transform: `translate(${mousePosition.x * -8}px, ${mousePosition.y * -8}px)`,
                      transition: 'transform 0.4s ease-out',
                    }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/f1dba3f88e404880bbdbb7f5e9b007c5?v=3bae17ae"
                        alt="Network Security"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-white font-medium mb-1">Network Security</h4>
                      <p className="text-white/50 text-xs">Zero trust access</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Wireless Access Card */}
                  <div
                    className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-purple-500/30 transition-all duration-500 hover:bg-white/[0.06]"
                    style={{
                      transform: `translate(${mousePosition.x * 6}px, ${mousePosition.y * -6}px)`,
                      transition: 'transform 0.6s ease-out',
                    }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/3e1d93b5453d4a8f8703636a08eaef92?v=f92efe0c"
                        alt="Wireless Access"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-white font-medium mb-1">Wireless Access</h4>
                      <p className="text-white/50 text-xs">Wi-Fi 6E & Wi-Fi 7</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-[#5D2B91]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>

                  {/* Cloud Networking Card */}
                  <div
                    className="group relative bg-white/[0.03] backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-500/30 transition-all duration-500 hover:bg-white/[0.06]"
                    style={{
                      transform: `translate(${mousePosition.x * -5}px, ${mousePosition.y * 8}px)`,
                      transition: 'transform 0.55s ease-out',
                    }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/66988727d6ca43ab98c82354e38e017b?v=e45b0468"
                        alt="Cloud-Based Networking"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-4">
                      <h4 className="text-white font-medium mb-1">Cloud Management</h4>
                      <p className="text-white/50 text-xs">ExtremeCloud IQ</p>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                </div>

                {/* Floating Platform ONE badge */}
                <div
                  className="absolute -bottom-6 -left-6 bg-[#0a0a0f]/90 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl"
                  style={{
                    transform: `translate(${mousePosition.x * 15}px, ${mousePosition.y * 15}px)`,
                    transition: 'transform 0.7s ease-out',
                  }}
                >
                  <img
                    src="https://extr-p-001.sitecorecontenthub.cloud/api/public/content/f9f18020d3dd43af9c3a524c2bb27a8a?v=fcbe4ae7"
                    alt="Extreme Platform ONE"
                    className="w-32 h-auto"
                  />
                  <p className="text-white/60 text-xs mt-2 max-w-[120px]">Unified network management</p>
                </div>

                {/* Stats overlay */}
                <div
                  className="absolute -top-4 -right-4 bg-[#0a0a0f]/90 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl"
                  style={{
                    transform: `translate(${mousePosition.x * -12}px, ${mousePosition.y * -12}px)`,
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                    <span className="text-xs text-white/60 uppercase tracking-wider">Live</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-6">
                      <span className="text-white/50 text-xs">Uptime</span>
                      <span className="text-emerald-400 text-sm font-medium">99.99%</span>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <span className="text-white/50 text-xs">Devices</span>
                      <span className="text-purple-400 text-sm font-medium">50K+</span>
                    </div>
                  </div>
                </div>

                {/* Decorative glow effects */}
                <div className="absolute -inset-10 bg-gradient-to-r from-[#5D2B91]/20 via-transparent to-cyan-500/20 rounded-3xl blur-3xl pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        {/* Premium scroll indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-light">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-400 to-purple-400 animate-[scrollLine_2s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>

      {/* Premium Trust Indicators */}
      <div className="relative bg-[#0a0a0f] border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#5D2B91]/10 via-transparent to-cyan-500/10" />
        <div className="max-w-[1500px] mx-auto px-6 lg:px-12 py-8">
          <div className="flex items-center justify-between gap-12 overflow-x-auto scrollbar-hide">
            {[
              { label: 'Gartner Magic Quadrant', sublabel: 'Leader in Enterprise Networking' },
              { label: 'ISO 27001 Certified', sublabel: 'Enterprise Security Standards' },
              { label: 'Wi-Fi Alliance', sublabel: 'Wi-Fi 6E & Wi-Fi 7 Certified' },
              { label: 'ENERGY STAR Partner', sublabel: 'Sustainable Technology' },
            ].map((item, index) => (
              <div key={index} className="flex items-center gap-4 min-w-max">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <div className="text-white/90 text-sm font-medium">{item.label}</div>
                  <div className="text-white/40 text-xs font-light">{item.sublabel}</div>
                </div>
                {index < 3 && <div className="h-8 w-px bg-white/10 ml-8" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Value Props */}
      <div className="relative bg-[#0a0a0f] py-24 overflow-hidden">
        {/* Circuit board background */}
        <CircuitBoardPattern opacity={0.04} />

        {/* Decorative E logos */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-80 h-80 opacity-5 pointer-events-none">
          <CircuitBoardELogo />
        </div>
        <div className="absolute -right-20 top-1/3 w-60 h-60 opacity-5 pointer-events-none rotate-12">
          <CircuitBoardELogo />
        </div>

        <div className="relative max-w-[1500px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h3 className="text-sm uppercase tracking-[0.3em] text-white/40 mb-4 font-light">Why Choose</h3>
            <h2 className="text-4xl md:text-5xl font-extralight text-white">Extreme Networks</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                ),
                title: 'Enterprise Security',
                desc: 'Zero-trust architecture with advanced threat protection, network segmentation, and comprehensive security analytics.',
                gradient: 'from-emerald-500',
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                ),
                title: 'Infinite Scalability',
                desc: 'From small offices to global enterprise deployments, scale your network seamlessly with cloud-native architecture.',
                gradient: 'from-blue-500',
              },
              {
                icon: (
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: 'AI-Driven Intelligence',
                desc: 'ExtremeCloud IQ with ML-powered insights, automated optimization, and predictive analytics for proactive management.',
                gradient: 'from-purple-500',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="group relative p-10 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-700 hover:bg-white/[0.04]"
              >
                <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r ${item.gradient} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                <div className="text-white/60 mb-8 group-hover:text-white/80 transition-colors duration-500">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-light text-white mb-4">{item.title}</h4>
                <p className="text-white/50 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Premium Stats */}
      <div className="relative bg-gradient-to-br from-[#5D2B91] via-[#4c1d7d] to-[#2d1155] py-24 overflow-hidden">
        {/* Circuit Board Background */}
        <CircuitBoardPattern opacity={0.15} />

        {/* Animated circuit lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="statLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity="0" />
                <stop offset="50%" stopColor="#06B6D4" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
              </linearGradient>
            </defs>
            {/* Horizontal animated lines */}
            <line x1="0" y1="30%" x2="100%" y2="30%" stroke="url(#statLineGrad)" strokeWidth="1">
              <animate attributeName="x1" values="-100%;100%" dur="8s" repeatCount="indefinite" />
              <animate attributeName="x2" values="0%;200%" dur="8s" repeatCount="indefinite" />
            </line>
            <line x1="0" y1="70%" x2="100%" y2="70%" stroke="url(#statLineGrad)" strokeWidth="1">
              <animate attributeName="x1" values="100%;-100%" dur="10s" repeatCount="indefinite" />
              <animate attributeName="x2" values="200%;0%" dur="10s" repeatCount="indefinite" />
            </line>
          </svg>
        </div>

        {/* Large E Logo watermark */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] opacity-10 pointer-events-none">
          <CircuitBoardELogo />
        </div>

        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-cyan-500/10 rounded-full blur-[150px]" />
        </div>

        <div className="relative max-w-[1500px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { value: '50000', suffix: '+', label: 'Enterprise Customers', sublabel: 'Worldwide' },
              { value: '100', suffix: '+', label: 'Countries', sublabel: 'Global Presence' },
              { value: '30', suffix: '+', label: 'Years', sublabel: 'Industry Leadership' },
            ].map((stat, index) => (
              <div key={index} className="group">
                <div className="text-6xl md:text-7xl lg:text-8xl font-extralight text-white mb-2">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-white/80 text-lg font-light">{stat.label}</div>
                <div className="text-white/40 text-sm font-light">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Keyframe animations */}
      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(0); }
          100% { transform: translateY(100%); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes particleFloat {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) translateX(20px);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;

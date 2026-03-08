import { useState, useEffect } from 'react';

const benefits = [
  {
    id: 1,
    title: 'Free Shipping',
    subtitle: 'On orders $500+',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Volume Pricing',
    subtitle: 'Save up to 25%',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Certified Refurbished',
    subtitle: 'Up to 40% off',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Extended Warranty',
    subtitle: '5-year protection',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Business Accounts',
    subtitle: 'Exclusive pricing',
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
];

const PromoBanner = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="relative bg-[#0a0a0f] border-y border-white/5">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#5D2B91]/5 via-transparent to-cyan-500/5" />

      <div className="relative max-w-[1500px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between py-4">
          {/* Benefits row */}
          <div className="flex items-center gap-0 overflow-x-auto scrollbar-hide w-full">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.id}
                className="flex items-center"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className={`flex items-center gap-3 px-6 py-2 rounded-full transition-all duration-300 cursor-default whitespace-nowrap ${
                    hoveredIndex === index
                      ? 'bg-white/5'
                      : ''
                  }`}
                >
                  <div className={`text-white/60 transition-colors duration-300 ${
                    hoveredIndex === index ? 'text-cyan-400' : ''
                  }`}>
                    {benefit.icon}
                  </div>
                  <div>
                    <p className={`text-sm font-medium transition-colors duration-300 ${
                      hoveredIndex === index ? 'text-white' : 'text-white/80'
                    }`}>
                      {benefit.title}
                    </p>
                    <p className="text-xs text-white/40">{benefit.subtitle}</p>
                  </div>
                </div>

                {/* Divider */}
                {index < benefits.length - 1 && (
                  <div className="h-8 w-px bg-white/10 mx-2" />
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#business"
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-full transition-all duration-300 whitespace-nowrap ml-4"
          >
            <span className="text-sm text-white/80">Learn More</span>
            <svg className="w-4 h-4 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;

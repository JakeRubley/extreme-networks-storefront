import { motion } from 'framer-motion';

const tiers = [
  {
    name: 'Standard',
    description: 'For small businesses getting started',
    discount: '10%',
    minOrder: '$500',
    features: [
      'Business pricing on all products',
      'Multi-user accounts (up to 5)',
      'Net 30 payment terms',
      'Standard support',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Professional',
    description: 'For growing organizations',
    discount: '15%',
    minOrder: '$2,500',
    features: [
      'Enhanced bulk discounts',
      'Multi-user accounts (up to 25)',
      'Net 30/60 payment terms',
      'Priority support',
      'Approval workflows',
      'Spending analytics',
    ],
    cta: 'Contact Sales',
    popular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large-scale deployments',
    discount: '25%+',
    minOrder: 'Custom',
    features: [
      'Custom volume pricing',
      'Unlimited users',
      'Net 30/60/90 terms',
      'Dedicated account manager',
      'Custom integrations',
      'SLA guarantees',
      'On-site support available',
    ],
    cta: 'Request Quote',
    popular: false,
  },
];

const PricingTiers = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Business Pricing Tiers
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Unlock greater savings with volume purchasing and enterprise agreements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative rounded-3xl overflow-hidden ${
                tier.popular
                  ? 'bg-gradient-to-b from-primary-600/20 to-dark-card border-2 border-primary-500'
                  : 'glass'
              }`}
            >
              {tier.popular && (
                <div className="absolute top-0 left-0 right-0 py-1 bg-primary-600 text-center text-sm font-medium text-white">
                  Most Popular
                </div>
              )}

              <div className={`p-6 ${tier.popular ? 'pt-10' : ''}`}>
                <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                <p className="text-gray-400 mt-1">{tier.description}</p>

                <div className="mt-6">
                  <span className="text-4xl font-bold text-gradient">{tier.discount}</span>
                  <span className="text-gray-400 ml-2">savings</span>
                </div>

                <p className="text-sm text-gray-500 mt-2">
                  Min. order: {tier.minOrder}
                </p>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <svg className="w-5 h-5 text-accent-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full mt-8 py-3 rounded-xl font-semibold transition-all ${
                    tier.popular
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white'
                      : 'glass hover:bg-white/10 text-white'
                  }`}
                >
                  {tier.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingTiers;

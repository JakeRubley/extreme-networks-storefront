const Footer = () => {
  return (
    <footer className="bg-[#232f3e] text-white">
      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-full bg-[#37475a] hover:bg-[#485769] py-4 text-sm transition"
      >
        Back to top
      </button>

      {/* Main Footer Links */}
      <div className="max-w-[1500px] mx-auto px-4 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Products */}
          <div>
            <h4 className="font-bold text-base mb-3">Products</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#switches" className="hover:underline">Network Switches</a></li>
              <li><a href="#access-points" className="hover:underline">Access Points</a></li>
              <li><a href="#industrial" className="hover:underline">Industrial Solutions</a></li>
              <li><a href="#" className="hover:underline">Cloud Management</a></li>
              <li><a href="#" className="hover:underline">Software & Licenses</a></li>
            </ul>
          </div>

          {/* Business */}
          <div>
            <h4 className="font-bold text-base mb-3">For Business</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Create Business Account</a></li>
              <li><a href="#" className="hover:underline">Business Pricing</a></li>
              <li><a href="#" className="hover:underline">Tax Exemption</a></li>
              <li><a href="#" className="hover:underline">Request a Quote</a></li>
              <li><a href="#" className="hover:underline">Volume Licensing</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-base mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">Contact Us</a></li>
              <li><a href="#" className="hover:underline">Technical Support</a></li>
              <li><a href="#" className="hover:underline">Documentation</a></li>
              <li><a href="#" className="hover:underline">Warranty Information</a></li>
              <li><a href="#" className="hover:underline">Returns & Exchanges</a></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-bold text-base mb-3">About Extreme</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:underline">About Us</a></li>
              <li><a href="#" className="hover:underline">Partner Program</a></li>
              <li><a href="#" className="hover:underline">Careers</a></li>
              <li><a href="#" className="hover:underline">Newsroom</a></li>
              <li><a href="#" className="hover:underline">Investor Relations</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700">
        <div className="max-w-[1500px] mx-auto px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#5d2b91] rounded flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <span className="font-bold">Extreme Networks</span>
            </div>

            {/* Language */}
            <button className="flex items-center gap-2 px-3 py-1 border border-gray-600 rounded hover:border-gray-400 transition">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <span className="text-sm">English</span>
            </button>

            {/* Currency */}
            <button className="flex items-center gap-2 px-3 py-1 border border-gray-600 rounded hover:border-gray-400 transition">
              <span className="text-sm">$ USD - U.S. Dollar</span>
            </button>

            {/* Country */}
            <button className="flex items-center gap-2 px-3 py-1 border border-gray-600 rounded hover:border-gray-400 transition">
              <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-4" />
              <span className="text-sm">United States</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="bg-[#131921] py-4">
        <div className="max-w-[1500px] mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400 mb-3">
            <a href="#" className="hover:underline">Conditions of Use</a>
            <a href="#" className="hover:underline">Privacy Notice</a>
            <a href="#" className="hover:underline">Your Ads Privacy Choices</a>
          </div>
          <p className="text-center text-xs text-gray-500">
            © 2024, Amazon.com, Inc. or its affiliates. Extreme Networks Store Demo.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

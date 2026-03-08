import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50">
      {/* Main Amazon Header */}
      <div className="amazon-header text-white">
        <div className="max-w-[1500px] mx-auto px-4 py-2 flex items-center gap-4">
          {/* Amazon Logo */}
          <a href="https://www.amazon.com" target="_blank" rel="noopener noreferrer" className="flex-shrink-0 py-2">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg"
              alt="Amazon"
              className="h-8 invert"
            />
          </a>

          {/* Deliver to */}
          <div className="hidden md:flex items-center gap-1 text-sm cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <div className="text-xs text-gray-300">Deliver to</div>
              <div className="font-bold text-sm">New York 10001</div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 flex">
            <select className="bg-gray-100 text-gray-700 text-xs px-2 rounded-l-md border-r border-gray-300 cursor-pointer">
              <option>All Departments</option>
              <option>Electronics</option>
              <option>Networking</option>
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Extreme Networks"
              className="flex-1 px-4 py-2 text-black text-sm focus:outline-none"
            />
            <button className="bg-[#febd69] hover:bg-[#f3a847] px-4 rounded-r-md">
              <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>

          {/* Language */}
          <div className="hidden lg:flex items-center gap-1 cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded">
            <img src="https://flagcdn.com/w20/us.png" alt="US" className="w-5" />
            <span className="text-sm font-bold">EN</span>
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </div>

          {/* Account */}
          <div className="cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded">
            <div className="text-xs text-gray-300">Hello, sign in</div>
            <div className="font-bold text-sm flex items-center">
              Account & Lists
              <svg className="w-3 h-3 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Returns */}
          <div className="hidden md:block cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded">
            <div className="text-xs text-gray-300">Returns</div>
            <div className="font-bold text-sm">& Orders</div>
          </div>

          {/* Cart */}
          <div className="flex items-center cursor-pointer hover:outline hover:outline-1 hover:outline-white p-2 rounded">
            <div className="relative">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              <span className="absolute -top-1 right-2 bg-[#f08804] text-white text-xs font-bold px-1.5 rounded-full">0</span>
            </div>
            <span className="font-bold text-sm">Cart</span>
          </div>
        </div>

        {/* Sub Navigation */}
        <div className="amazon-header-bottom">
          <div className="max-w-[1500px] mx-auto px-4 py-1 flex items-center gap-4 text-sm">
            <button className="flex items-center gap-1 hover:outline hover:outline-1 hover:outline-white p-2 rounded">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="font-bold">All</span>
            </button>
            <a href="https://www.amazon.com/gp/goldbox" target="_blank" rel="noopener noreferrer" className="hover:outline hover:outline-1 hover:outline-white p-2 rounded">Today's Deals</a>
            <a href="https://www.amazon.com/gp/help/customer/display.html" target="_blank" rel="noopener noreferrer" className="hover:outline hover:outline-1 hover:outline-white p-2 rounded">Customer Service</a>
            <a href="https://www.amazon.com/registries" target="_blank" rel="noopener noreferrer" className="hover:outline hover:outline-1 hover:outline-white p-2 rounded">Registry</a>
            <a href="https://www.amazon.com/gift-cards" target="_blank" rel="noopener noreferrer" className="hover:outline hover:outline-1 hover:outline-white p-2 rounded">Gift Cards</a>
            <a href="https://www.amazon.com/b?node=12766669011" target="_blank" rel="noopener noreferrer" className="hover:outline hover:outline-1 hover:outline-white p-2 rounded">Sell</a>
          </div>
        </div>
      </div>

      {/* Brand Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1500px] mx-auto px-4 py-3 flex items-center justify-between">
          {/* Brand Logo - Official Extreme Networks */}
          <Link to="/" className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {/* Official Extreme Networks Logo */}
              <svg className="h-12" viewBox="0 0 280 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Purple E Icon - Geometric bracket style */}
                <g fill="#5D2B91">
                  {/* Left bracket */}
                  <path d="M0 8 L0 52 L8 60 L8 52 L8 8 L8 0 L0 8 Z"/>
                  {/* Top horizontal */}
                  <path d="M8 0 L40 0 L40 8 L8 8 Z"/>
                  {/* Middle horizontal */}
                  <path d="M8 26 L32 26 L32 34 L8 34 Z"/>
                  {/* Bottom horizontal */}
                  <path d="M8 52 L40 52 L40 60 L8 60 Z"/>
                  {/* Top diagonal connector */}
                  <path d="M40 0 L48 8 L40 8 Z"/>
                  {/* Bottom diagonal connector */}
                  <path d="M40 52 L48 52 L40 60 Z"/>
                </g>
                {/* Extreme text */}
                <text x="60" y="38" fontFamily="Arial, sans-serif" fontSize="32" fontWeight="700" fill="#5D2B91">Extreme</text>
                <text x="210" y="28" fontFamily="Arial, sans-serif" fontSize="10" fill="#5D2B91">®</text>
                {/* networks text */}
                <text x="60" y="55" fontFamily="Arial, sans-serif" fontSize="18" fontWeight="400" fill="#5D2B91">networks</text>
              </svg>
              <div className="border-l-2 border-gray-300 pl-3 ml-2">
                <p className="text-sm font-semibold text-[#5D2B91]">for Business</p>
                <p className="text-xs text-gray-500">Official Amazon Store</p>
              </div>
            </div>
          </Link>

          {/* Follow & Share */}
          <div className="flex items-center gap-3">
            <button className="btn-amazon-primary flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" />
              </svg>
              Follow
            </button>
            <button className="text-gray-600 hover:text-gray-800 p-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="max-w-[1500px] mx-auto px-4">
          <nav className="flex items-center gap-8 text-sm font-medium">
            <Link
              to="/"
              className={`category-tab py-3 transition-colors ${
                isActive('/') && location.pathname === '/'
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              About
            </Link>
            <Link
              to="/switches"
              className={`category-tab py-3 transition-colors ${
                isActive('/switches')
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              Network Switches
            </Link>
            <Link
              to="/access-points"
              className={`category-tab py-3 transition-colors ${
                isActive('/access-points')
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              Access Points
            </Link>
            <Link
              to="/industrial"
              className={`category-tab py-3 transition-colors ${
                isActive('/industrial')
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              Industrial
            </Link>
            <Link
              to="/cloud"
              className={`category-tab py-3 transition-colors ${
                isActive('/cloud')
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              Cloud Management
            </Link>
            <Link
              to="/business"
              className={`category-tab py-3 transition-colors ${
                isActive('/business')
                  ? 'text-[#c45500] border-b-2 border-[#c45500]'
                  : 'text-gray-700 hover:text-[#c45500]'
              }`}
            >
              For Business
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

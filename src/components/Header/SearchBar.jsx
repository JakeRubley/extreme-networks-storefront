import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllProducts } from '../../data/products';

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (query.length > 1) {
      const allProducts = getAllProducts();
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <div className={`relative flex items-center transition-all duration-300 ${
        isFocused ? 'scale-105' : ''
      }`}>
        <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-600 via-secondary-500 to-accent-500 opacity-0 blur transition-opacity duration-300 ${
          isFocused ? 'opacity-50' : ''
        }`} />

        <div className="relative flex items-center w-full">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            placeholder="Search switches, access points, solutions..."
            className="w-full px-5 py-3 pl-12 bg-dark-card/80 backdrop-blur-sm border border-dark-border rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-primary-500 transition-colors"
          />
          <svg
            className="absolute left-4 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>

          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-4 p-1 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {isFocused && results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 glass rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="p-2">
              {results.map((product) => (
                <button
                  key={product.id}
                  onClick={() => {
                    setQuery('');
                    setIsFocused(false);
                  }}
                  className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-primary-800/30 transition-colors text-left"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-white truncate">{product.name}</div>
                    <div className="text-sm text-gray-400">${product.businessPrice}</div>
                  </div>
                  <span className="text-xs px-2 py-1 bg-primary-800/50 text-primary-300 rounded-lg capitalize">
                    {product.category}
                  </span>
                </button>
              ))}
            </div>
            <div className="px-4 py-3 border-t border-dark-border bg-dark-card/50">
              <button className="text-sm text-accent-400 hover:text-accent-300 transition-colors">
                View all results for "{query}"
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;

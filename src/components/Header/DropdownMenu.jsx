import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const DropdownMenu = ({ title, items, isOpen, onMouseEnter, onMouseLeave }) => {
  return (
    <div
      className="relative"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button className="flex items-center gap-1 px-4 py-2 text-gray-200 hover:text-white transition-colors">
        <span>{title}</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 mt-2 w-64 glass rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            <div className="p-2">
              {items.map((item, index) => (
                <Link
                  key={index}
                  to={item.href || '#'}
                  className="block px-4 py-3 rounded-xl text-gray-200 hover:bg-primary-800/50 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    {item.icon && (
                      <span className="text-accent-400 group-hover:text-accent-300 transition-colors">
                        {item.icon}
                      </span>
                    )}
                    <div>
                      <div className="font-medium">{item.name}</div>
                      {item.description && (
                        <div className="text-sm text-gray-400">{item.description}</div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DropdownMenu;

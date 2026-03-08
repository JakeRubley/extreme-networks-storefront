import { useState } from 'react';

const ProductCard = ({ product, index = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const savings = product.listPrice ? Math.round(((product.listPrice - product.businessPrice) / product.listPrice) * 100) : 0;

  return (
    <div
      className="group bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:border-gray-300 hover:shadow-lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative bg-gray-50 p-4">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2 py-0.5 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-wide rounded">
              New
            </span>
          )}
          {product.isRenewed && (
            <span className="px-2 py-0.5 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wide rounded">
              Renewed
            </span>
          )}
        </div>

        {savings > 0 && (
          <div className="absolute top-3 right-3 z-10">
            <span className="px-2 py-0.5 bg-red-500 text-white text-[10px] font-bold rounded">
              {savings}% OFF
            </span>
          </div>
        )}

        {/* Product Image */}
        <a href={product.amazonUrl} target="_blank" rel="noopener noreferrer" className="block">
          <div className="aspect-square flex items-center justify-center p-2">
            {!imageLoaded && (
              <div className="absolute inset-4 bg-gray-200 animate-pulse rounded-lg" />
            )}
            <img
              src={product.image}
              alt={product.name}
              className={`max-w-full max-h-full object-contain transition-transform duration-500 ${
                isHovered ? 'scale-105' : 'scale-100'
              } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.target.src = 'https://extr-p-001.sitecorecontenthub.cloud/api/public/content/121c009e14e849ea89beda50bb592994?v=bb0040b2';
                setImageLoaded(true);
              }}
            />
          </div>
        </a>
      </div>

      {/* Content */}
      <div className="p-4 border-t border-gray-100">
        {/* Category */}
        {product.subcategory && (
          <p className="text-[10px] font-medium text-purple-600 uppercase tracking-wider mb-1.5">
            {product.subcategory}
          </p>
        )}

        {/* Title */}
        <h3 className="mb-2">
          <a
            href={product.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-gray-900 hover:text-purple-700 line-clamp-2 leading-tight transition-colors"
          >
            {product.name}
          </a>
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400' : 'text-gray-200'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews?.toLocaleString() || 0})</span>
        </div>

        {/* Price */}
        <div className="mb-3">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-gray-900">
              ${product.businessPrice?.toLocaleString()}
            </span>
            {product.listPrice && (
              <span className="text-sm text-gray-400 line-through">
                ${product.listPrice?.toLocaleString()}
              </span>
            )}
          </div>
          {product.prime && (
            <div className="flex items-center gap-1 mt-1">
              <svg className="w-10 h-3" viewBox="0 0 50 12" fill="none">
                <text x="0" y="10" fontFamily="Arial" fontSize="10" fontWeight="bold" fontStyle="italic" fill="#00A8E1">prime</text>
              </svg>
              <span className="text-[10px] text-gray-500">FREE Delivery</span>
            </div>
          )}
        </div>

        {/* Business Pricing Indicator */}
        {product.bulkPricing && product.bulkPricing.length > 0 && (
          <div className="flex items-center gap-1.5 mb-3 text-[11px] text-purple-700">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            <span>Business pricing available</span>
          </div>
        )}

        {/* Buy Button */}
        <a
          href={product.amazonUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full py-2.5 bg-gradient-to-b from-[#f7dfa5] to-[#f0c14b] hover:from-[#f5d78e] hover:to-[#eeb933] border border-[#a88734] rounded-lg text-sm font-medium text-gray-900 text-center transition-all"
        >
          View on Amazon
        </a>
      </div>
    </div>
  );
};

export default ProductCard;

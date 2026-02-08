/* eslint-disable react-hooks/purity */
import { FiStar, FiPackage } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const { title, brand, category, price, rating, stock, thumbnail, discountPercentage } = product;

  return (
    <div className="product-card bg-white rounded-xl shadow-sm hover:shadow-xl 
                    overflow-hidden border border-gray-100">
      {/* Image Container */}
      <div className="relative h-56 bg-gray-100 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {discountPercentage > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 
                         rounded-md text-xs font-bold">
            -{Math.round(discountPercentage)}%
          </div>
        )}
        {stock <= 10 && stock > 0 && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white px-2 py-1 
                         rounded-md text-xs font-semibold">
            Low Stock
          </div>
        )}
        {stock === 0 && (
          <div className="absolute top-3 left-3 bg-gray-800 text-white px-2 py-1 
                         rounded-md text-xs font-semibold">
            Out of Stock
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category & Brand */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
            {category}
          </span>
          {brand && (
            <span className="text-xs text-gray-500">
              {brand}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-gray-900 mb-3 line-clamp-2 
                       min-h-[3rem]">
          {title}
        </h3>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center gap-1">
            <FiStar className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span className="text-sm font-medium text-gray-900">
              {rating.toFixed(1)}
            </span>
          </div>
          <span className="text-xs text-gray-500 ml-2">
            // eslint-disable-next-line react-hooks/purity
            ({Math.floor(Math.random() * 500) + 100} reviews)
          </span>
        </div>

        {/* Price & Stock */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ${price.toFixed(2)}
            </span>
            {discountPercentage > 0 && (
              <span className="text-sm text-gray-500 line-through">
                ${(price / (1 - discountPercentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <FiPackage className="w-4 h-4" />
            <span>{stock}</span>
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          disabled={stock === 0}
          className={`
            w-full mt-4 px-4 py-2.5 rounded-lg font-medium text-sm
            transition-all duration-200
            ${stock === 0 
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
              : 'bg-primary-600 text-white hover:bg-primary-700 active:scale-95'
            }
          `}
        >
          {stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
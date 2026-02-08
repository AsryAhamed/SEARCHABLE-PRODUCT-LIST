/* eslint-disable react-hooks/static-components */
import { FiX, FiFilter } from 'react-icons/fi';
import { useState } from 'react';

export default function FiltersPanel({ 
  filters, 
  onFilterChange, 
  categories, 
  priceRange,
  onClearAll 
}) {
  const [isOpen, setIsOpen] = useState(false);

  const ratingOptions = [
    { value: null, label: 'All Ratings' },
    { value: 3, label: '3★ & above' },
    { value: 4, label: '4★ & above' },
    { value: 4.5, label: '4.5★ & above' },
  ];

  const hasActiveFilters = 
    filters.category !== 'all' ||
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.minRating !== null ||
    filters.inStockOnly;

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <select
          value={filters.category}
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Price Range
        </label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <input
              type="number"
              placeholder="Min"
              value={filters.minPrice ?? ''}
              onChange={(e) => onFilterChange('minPrice', e.target.value ? Number(e.target.value) : null)}
              min={priceRange.min}
              max={priceRange.max}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <input
              type="number"
              placeholder="Max"
              value={filters.maxPrice ?? ''}
              onChange={(e) => onFilterChange('maxPrice', e.target.value ? Number(e.target.value) : null)}
              min={priceRange.min}
              max={priceRange.max}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                         focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
        <div className="mt-2 flex justify-between text-xs text-gray-500">
          <span>${priceRange.min}</span>
          <span>${priceRange.max}</span>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Minimum Rating
        </label>
        <select
          value={filters.minRating ?? ''}
          onChange={(e) => onFilterChange('minRating', e.target.value ? Number(e.target.value) : null)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
        >
          {ratingOptions.map(option => (
            <option key={option.value} value={option.value ?? ''}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* In Stock Toggle */}
      <div>
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) => onFilterChange('inStockOnly', e.target.checked)}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded 
                       focus:ring-primary-500 cursor-pointer"
          />
          <span className="ml-2 text-sm text-gray-700">In Stock Only</span>
        </label>
      </div>

      {/* Clear All Button */}
      {hasActiveFilters && (
        <button
          onClick={onClearAll}
          className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg 
                     hover:bg-gray-200 transition-colors text-sm font-medium"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Mobile Filter Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-primary-600 text-white 
                   rounded-full shadow-lg hover:bg-primary-700 transition-all duration-200
                   flex items-center gap-2"
      >
        <FiFilter className="w-5 h-5" />
        {hasActiveFilters && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full 
                         text-xs flex items-center justify-center">
            !
          </span>
        )}
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Filters Panel */}
      <div
        className={`
          fixed lg:sticky top-0 left-0 h-screen lg:h-auto 
          w-80 lg:w-full bg-white z-40 lg:z-0
          overflow-y-auto lg:overflow-visible
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="p-6 lg:p-0">
          {/* Mobile Header */}
          <div className="lg:hidden flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FiFilter className="w-5 h-5" />
              Filters
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <FiX className="w-6 h-6" />
            </button>
          </div>

          {/* Desktop Header */}
          <div className="hidden lg:block mb-6">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <FiFilter className="w-5 h-5" />
              Filters
            </h2>
          </div>

          // eslint-disable-next-line react-hooks/static-components
          <FilterContent />
        </div>
      </div>
    </>
  );
}
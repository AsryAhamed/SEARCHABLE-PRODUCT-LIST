import { FiX } from 'react-icons/fi';

export default function ActiveFilterChips({ filters, onRemoveFilter, onClearAll }) {
  const activeFilters = [];

  if (filters.category && filters.category !== 'all') {
    activeFilters.push({
      key: 'category',
      label: `Category: ${filters.category}`,
      value: 'all'
    });
  }

  if (filters.minPrice !== null) {
    activeFilters.push({
      key: 'minPrice',
      label: `Min: $${filters.minPrice}`,
      value: null
    });
  }

  if (filters.maxPrice !== null) {
    activeFilters.push({
      key: 'maxPrice',
      label: `Max: $${filters.maxPrice}`,
      value: null
    });
  }

  if (filters.minRating !== null) {
    activeFilters.push({
      key: 'minRating',
      label: `${filters.minRating}★+`,
      value: null
    });
  }

  if (filters.inStockOnly) {
    activeFilters.push({
      key: 'inStockOnly',
      label: 'In Stock',
      value: false
    });
  }

  if (activeFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <span className="text-sm font-medium text-gray-700">Active Filters:</span>
      {activeFilters.map((filter) => (
        <button
          key={filter.key}
          onClick={() => onRemoveFilter(filter.key, filter.value)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-100 
                     text-primary-700 rounded-full text-sm font-medium
                     hover:bg-primary-200 transition-colors duration-200
                     group"
        >
          <span>{filter.label}</span>
          <FiX className="w-4 h-4 group-hover:scale-110 transition-transform" />
        </button>
      ))}
      {activeFilters.length > 1 && (
        <button
          onClick={onClearAll}
          className="text-sm text-gray-600 hover:text-gray-900 font-medium 
                     underline transition-colors ml-2"
        >
          Clear All
        </button>
      )}
    </div>
  );
}
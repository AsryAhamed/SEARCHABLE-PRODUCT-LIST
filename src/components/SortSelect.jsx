import { FiArrowDown, FiArrowUp } from 'react-icons/fi';

export default function SortSelect({ value, onChange }) {
  const sortOptions = [
    { value: '', label: 'Default' },
    { value: 'price-low', label: 'Price: Low to High', icon: FiArrowUp },
    { value: 'price-high', label: 'Price: High to Low', icon: FiArrowDown },
    { value: 'rating', label: 'Rating: High to Low', icon: FiArrowDown },
    { value: 'name', label: 'Name: A to Z' },
  ];

  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full pl-3 pr-10 py-2.5 border border-gray-300 rounded-lg 
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent 
                   appearance-none cursor-pointer transition-all duration-200 text-sm
                   bg-white hover:border-gray-400"
      >
        {sortOptions.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
        <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}
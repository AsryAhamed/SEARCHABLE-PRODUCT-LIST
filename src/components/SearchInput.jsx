import { FiSearch, FiX } from 'react-icons/fi';

export default function SearchInput({ value, onChange, onClear }) {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <FiSearch className="h-5 w-5 text-gray-400" />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title, brand, or category..."
        className="block w-full pl-10 pr-10 py-2.5 border border-gray-300 rounded-lg 
                   focus:ring-2 focus:ring-primary-500 focus:border-transparent 
                   transition-all duration-200 text-sm"
      />
      {value && (
        <button
          onClick={onClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 
                     hover:text-gray-600 transition-colors"
          aria-label="Clear search"
        >
          <FiX className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
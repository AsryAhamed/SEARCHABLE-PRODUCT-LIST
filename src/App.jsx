import { useState, useMemo, useEffect } from 'react';
import { FiShoppingBag } from 'react-icons/fi';
import { useDebounce } from './hooks/useDebounce';
import { useProducts } from './hooks/useProducts';
import { applyFilters, applySorting, getUniqueCategories, getPriceRange } from './utils/filterUtils';
import SearchInput from './components/SearchInput';
import SortSelect from './components/SortSelect';
import FiltersPanel from './components/FiltersPanel';
import ActiveFilterChips from './components/ActiveFilterChips';
import ProductCard from './components/ProductCard';
import Pagination from './components/Pagination';
import './App.css';

function App() {
  const { products, loading, error } = useProducts();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  
  const [filters, setFilters] = useState({
    category: 'all',
    minPrice: null,
    maxPrice: null,
    minRating: null,
    inStockOnly: false,
  });

  // Debounce search query
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Get unique categories and price range
  const categories = useMemo(() => getUniqueCategories(products), [products]);
  const priceRange = useMemo(() => getPriceRange(products), [products]);

  // Apply filters and sorting
  const filteredAndSortedProducts = useMemo(() => {
    let result = applyFilters(products, filters, debouncedSearch);
    result = applySorting(result, sortBy);
    return result;
  }, [products, filters, debouncedSearch, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedProducts.length / pageSize);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredAndSortedProducts.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedProducts, currentPage, pageSize]);

  // Reset to page 1 when filters/search/sort change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCurrentPage(1);
  }, [filters, debouncedSearch, sortBy]);

  // Handlers
  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleRemoveFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleClearAllFilters = () => {
    setFilters({
      category: 'all',
      minPrice: null,
      maxPrice: null,
      minRating: null,
      inStockOnly: false,
    });
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <FiShoppingBag className="w-8 h-8 text-primary-600" />
              <h1 className="text-2xl font-bold text-gray-900">Product Store</h1>
            </div>
            <div className="text-sm text-gray-600">
              {filteredAndSortedProducts.length} products
            </div>
          </div>

          {/* Search and Sort Controls */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                onClear={() => setSearchQuery('')}
              />
            </div>
            <div className="w-full sm:w-64">
              <SortSelect value={sortBy} onChange={setSortBy} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <FiltersPanel
              filters={filters}
              onFilterChange={handleFilterChange}
              categories={categories}
              priceRange={priceRange}
              onClearAll={handleClearAllFilters}
            />
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Active Filter Chips */}
            <ActiveFilterChips
              filters={filters}
              onRemoveFilter={handleRemoveFilter}
              onClearAll={handleClearAllFilters}
            />

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 
                                  border-primary-600 mx-auto mb-4"></div>
                  <p className="text-gray-600">Loading products...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <p className="text-red-800 font-medium">Error loading products</p>
                <p className="text-red-600 text-sm mt-2">{error}</p>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredAndSortedProducts.length === 0 && (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <FiShoppingBag className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No products found
                </h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={handleClearAllFilters}
                  className="px-6 py-2 bg-primary-600 text-white rounded-lg 
                           hover:bg-primary-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Products Grid */}
            {!loading && !error && paginatedProducts.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
                                gap-6 mb-8">
                  {paginatedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  pageSize={pageSize}
                  onPageChange={handlePageChange}
                  onPageSizeChange={handlePageSizeChange}
                  totalItems={filteredAndSortedProducts.length}
                />
              </>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            Built with React 18 + Vite + Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
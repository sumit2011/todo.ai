import { Search } from 'lucide-react';

function SearchBar({ searchQuery, setSearchQuery, darkMode }) {
  return (
    <div className="mb-4">
      <div className="relative">
        <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
          darkMode ? 'text-gray-400' : 'text-gray-400'
        }`} size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tasks by name or category..."
          className={`w-full pl-10 pr-4 py-2.5 rounded-lg border transition-colors ${
            darkMode 
              ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
              : 'bg-white border-gray-300 text-gray-800'
          } focus:outline-none focus:ring-2 focus:ring-indigo-500`}
        />
      </div>
    </div>
  );
}

export default SearchBar;

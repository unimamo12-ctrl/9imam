
import React from 'react';
import { SearchIcon } from './icons/SearchIcon';

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, setSearchTerm, onSearch }) => {

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="w-full md:max-w-md">
      <div className="relative flex items-center w-full">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="ابحث بالاسم أو رقم التسجيل..."
          className="w-full py-3 pr-12 pl-4 text-gray-700 bg-gray-100 dark:bg-gray-700 dark:text-gray-200 border-2 border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-300"
        />
        <button
          onClick={onSearch}
          className="absolute right-0 top-0 h-full px-4 text-gray-500 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none"
        >
          <SearchIcon />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;

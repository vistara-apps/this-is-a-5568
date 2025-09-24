import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ placeholder = 'Search NFTs, collections...', value, onChange, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-dark-text-secondary" />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        className="block w-full pl-10 pr-4 py-3 border border-white/20 rounded-lg bg-dark-surface text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent"
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchBar;
import React from 'react';
import FilterListIcon from '@mui/icons-material/FilterList';

interface TopMenuBarProps {
  onFilterClick: () => void;
}

const TopMenuBar: React.FC<TopMenuBarProps> = ({ onFilterClick }) => {
  return (
    <div className="w-full bg-white/95 backdrop-blur-xl px-6 py-5 shadow-xl sticky top-0 z-40 border-b border-gray-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        <h1 className="text-3xl font-bold bg-gradient-to-r from-[#17428E] to-[#0f346d] bg-clip-text text-transparent">
          Company Lists
        </h1>

<div className="flex items-center gap-3">
          <button onClick={onFilterClick} className="hidden md:flex items-center gap-3 bg-gradient-to-r from-[#17428E] to-[#123670] hover:from-[#123670] hover:to-[#0f346d] text-white font-poppins font-semibold px-7 py-3.5 rounded-2xl transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 focus:outline-none border border-white/20 backdrop-blur-md">
            <FilterListIcon className="text-xl" />
            <span className="tracking-wide">Apply Filters</span>
          </button>
          <button onClick={onFilterClick} className="md:hidden p-4 rounded-2xl bg-gradient-to-br from-[#17428E] to-[#123670] text-white shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-110 active:scale-95">
            <FilterListIcon className="text-2xl" />
          </button>
        </div> 
      </div>
    </div>
  );
};

export default TopMenuBar;
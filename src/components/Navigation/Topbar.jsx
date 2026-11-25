import React from 'react';
import { HiOutlineMenu, HiOutlineBell, HiOutlineSearch } from 'react-icons/hi';

const Topbar = ({ onMenuClick }) => {
  return (
    <div className="h-full flex items-center justify-between px-4 md:px-6  bg-white">
      {/* Left side: Mobile Menu & Search */}
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick} 
          className="lg:hidden p-1 text-gray-600 hover:text-primary transition cursor-pointer"
        >
          <HiOutlineMenu size={24} />
        </button>
        
        <div className="hidden md:flex items-center gap-2 bg-bg border border-border px-3 py-2 rounded-lg">
          <HiOutlineSearch className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent text-sm outline-none w-48"
          />
        </div>
      </div>

      {/* Right side: Notifications */}
      <div className="flex items-center gap-4">
        <button className="text-gray-500 hover:text-primary transition p-1">
          <HiOutlineBell size={22} />
        </button>
      </div>
    </div>
  );
};

export default Topbar;
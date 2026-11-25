import React from 'react';
import NavItems from './NavItems';

const Sidebar = ({ closeSidebar }) => {
  return (
    <div className="flex flex-col h-full w-full ">
      {/* Brand Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border">
        <h1 className="text-xl font-bold text-primary tracking-tight">Interview Booking</h1>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto p-4 scroll ">
        <NavItems closeSidebar={closeSidebar} />
      </div>

      {/* User Profile Footer */}
      <div className="p-4 border-t border-border flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-secondary text-white flex items-center justify-center font-bold">
          A
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-800">Amphlo B2B </p>
          <p className="text-xs text-gray-500">Admin</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
import React from 'react';
import { NavLink } from 'react-router-dom';
import { HiOutlineHome, HiOutlineCalendar, HiOutlineCog,   } from 'react-icons/hi';
import { FaCircleUser } from "react-icons/fa6";

export const navItems = [
  { label: 'Dashboard', to: '/', icon: HiOutlineHome },
  { label: 'Agent List', to: '/staff', icon: FaCircleUser },
  { label: 'Agent View', to: '/agent-view', icon: HiOutlineCalendar },
  { label: 'Settings', to: '/settings', icon: HiOutlineCog },
];

const NavItems = ({ closeSidebar }) => {
  return (
    <nav className="space-y-1">
      {navItems.map(({ label, to, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'} 
          onClick={closeSidebar} 
          className={({ isActive }) => 
            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              isActive 
                ? 'bg-primary/10 text-primary font-semibold' 
                : 'text-gray-600 hover:bg-gray-100 hover:text-primary'
            }`
          }
        >
          <span className="svg"><Icon /></span>
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default NavItems;
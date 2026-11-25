import React, { useState, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../Navigation/Sidebar';
import Topbar from '../Navigation/Topbar';

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar automatically on route change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg">
      
      {/* Mobile Overlay (Dark backdrop) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`
          fixed lg:static top-0 left-0 z-40 h-full w-[30vh] bg-white border-r border-border
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <Sidebar closeSidebar={() => setIsSidebarOpen(false)} />
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full min-w-0">
        
        {/* Header */}
        <header className="h-16 shrink-0 border-b border-border">
          <Topbar onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll">
          <Outlet />
        </div>
        
      </main>
    </div>
  );
}

export default Layout;
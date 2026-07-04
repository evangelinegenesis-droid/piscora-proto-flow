import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';

const Layout = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 md:pb-0">
      <main className="max-w-lg mx-auto min-h-screen bg-white shadow-sm">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;

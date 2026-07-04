import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, MessageSquare, ShoppingBag, BarChart3, User } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'Home', path: '/dashboard' },
    { icon: MessageSquare, label: 'Assistant', path: '/assistant' },
    { icon: ShoppingBag, label: 'Market', path: '/marketplace' },
    { icon: BarChart3, label: 'Records', path: '/records' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  // Hide bottom nav on splash, onboarding and auth screens
  const hideNav = ['/', '/onboarding', '/login', '/signup', '/forgot-password'].includes(location.pathname);
  if (hideNav) return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-6 py-3 pb-8 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.03)]">
      <div className="flex justify-between items-center max-w-lg mx-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex flex-col items-center space-y-1 transition-colors ${isActive ? "text-primary" : "text-slate-400"}`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-semibold">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;

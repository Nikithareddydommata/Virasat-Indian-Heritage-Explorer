
import React from 'react';
import { View } from '../types';

interface NavigationProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: 'home', icon: 'fa-house', label: 'Home' },
    { id: 'explore', icon: 'fa-map-location-dot', label: 'Explore' },
    { id: 'translate', icon: 'fa-language', label: 'Translate' },
    { id: 'profile', icon: 'fa-user', label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 px-6 py-2 flex justify-between items-center z-50 safe-area-inset-bottom">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setView(item.id as View)}
          className={`flex flex-col items-center gap-1 transition-all duration-200 ${
            currentView === item.id ? 'text-orange-600' : 'text-stone-400'
          }`}
        >
          <i className={`fa-solid ${item.icon} text-xl`}></i>
          <span className="text-[10px] font-medium uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;

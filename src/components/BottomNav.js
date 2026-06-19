import React from 'react';

const BottomNav = () => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 pb-safe bg-surface-container-lowest border-t border-outline-variant">
      <a
        className="flex flex-col items-center justify-center bg-primary-container text-on-primary-container rounded-full px-4 py-1"
        href="#/"
      >
        <span className="text-lg">🏠</span>
        <span className="font-label-caps text-[10px]">Home</span>
      </a>
      <a
        className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1"
        href="#planner"
      >
        <span className="text-lg">🍽️</span>
        <span className="font-label-caps text-[10px]">My Plan</span>
      </a>
      <a
        className="flex flex-col items-center justify-center text-on-surface-variant px-4 py-1"
        href="#/"
      >
        <span className="text-lg">👤</span>
        <span className="font-label-caps text-[10px]">Profile</span>
      </a>
    </nav>
  );
};

export default BottomNav;

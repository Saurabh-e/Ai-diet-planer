import React from 'react';

const Header = () => {
  return (
    <header className="w-full sticky top-0 z-50 bg-surface-container-lowest border-b border-outline-variant">
      <nav className="flex items-center justify-between px-md py-sm max-w-container-max mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-primary text-3xl">🥗</span>
          <span className="font-headline-md text-headline-md font-bold text-primary">
            NutriMind AI
          </span>
        </div>
        <div className="hidden md:flex items-center gap-lg">
          <a
            className="text-primary font-bold font-label-caps text-label-caps"
            href="#/"
          >
            Home
          </a>
          <a
            className="text-on-surface-variant font-label-caps text-label-caps hover:bg-surface-container-low transition-colors px-2 py-1 rounded"
            href="#planner"
          >
            My Plan
          </a>
          <a
            className="text-on-surface-variant font-label-caps text-label-caps hover:bg-surface-container-low transition-colors px-2 py-1 rounded"
            href="#/"
          >
            Profile
          </a>
        </div>
        <button className="md:hidden text-on-surface-variant">
          <span>☰</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;

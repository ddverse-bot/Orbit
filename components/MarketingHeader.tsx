
import React from 'react';
import { OrbitIcon } from './Icons';
import { Page } from '../types';

interface MarketingHeaderProps {
  navigateTo: (page: Page) => void;
  currentPage: Page;
}

export const MarketingHeader: React.FC<MarketingHeaderProps> = ({ navigateTo, currentPage }) => {
  const navLinkClasses = (page: Page) => 
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      currentPage === page 
      ? 'text-white' 
      : 'text-slate-400 hover:text-white'
    }`;
  
  return (
    <header className="bg-slate-900/70 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigateTo('home')}>
          <OrbitIcon className="w-8 h-8 text-violet-400" />
          <h1 className="text-xl font-bold text-white tracking-tight">Orbit</h1>
        </div>
        <nav className="hidden md:flex items-center space-x-2">
          <button onClick={() => navigateTo('home')} className={navLinkClasses('home')}>
            Home
          </button>
          <button onClick={() => navigateTo('features')} className={navLinkClasses('features')}>
            Features
          </button>
          <button onClick={() => navigateTo('pricing')} className={navLinkClasses('pricing')}>
            Pricing
          </button>
        </nav>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigateTo('login')}
            className="text-slate-300 hover:text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors"
          >
            Sign In
          </button>
          <button 
            onClick={() => navigateTo('signup')}
            className="bg-violet-600 text-white font-semibold py-2 px-4 rounded-lg text-sm hover:bg-violet-500 transition-colors"
          >
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
};

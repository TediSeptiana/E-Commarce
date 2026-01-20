
import React from 'react';
import { AppView } from '../types';

interface NavbarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  cartCount: number;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 glass-morphism border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center cursor-pointer" 
            onClick={() => setView(AppView.HOME)}
          >
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              LUMINA LUXE
            </span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button 
              onClick={() => setView(AppView.HOME)}
              className={`${currentView === AppView.HOME ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-500 font-medium transition-colors`}
            >
              Home
            </button>
            <button 
              onClick={() => setView(AppView.SHOP)}
              className={`${currentView === AppView.SHOP ? 'text-indigo-600' : 'text-slate-600'} hover:text-indigo-500 font-medium transition-colors`}
            >
              Shop
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setView(AppView.CART)}
              className="relative p-2 text-slate-600 hover:text-indigo-600 transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-indigo-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

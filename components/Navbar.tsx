import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '首页 Home', view: ViewState.HOME },
    { label: '关于 About', view: ViewState.ABOUT },
    { label: '作品 Portfolio', view: ViewState.PORTFOLIO },
    { label: '文论 Writing', view: ViewState.WRITING },
    { label: '雅趣 Hobbies', view: ViewState.HOBBIES },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-paper/95 shadow-sm py-2' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer group" onClick={() => setView(ViewState.HOME)}>
            <div className="w-8 h-8 bg-chinese-red text-paper flex items-center justify-center font-display font-bold text-xl rounded-sm group-hover:bg-ink transition-colors">
              L
            </div>
            <div className="ml-3 flex flex-col">
              <span className="font-serif font-bold text-lg text-ink tracking-widest group-hover:text-chinese-red transition-colors">LADY SLAY</span>
              <span className="text-[10px] font-sans text-stone-500 uppercase tracking-widest">张鹤麟的作品集</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => setView(item.view)}
                className={`font-serif text-sm tracking-wider transition-all duration-300 relative group ${
                  currentView === item.view ? 'text-chinese-red font-bold' : 'text-stone-600 hover:text-ink'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-2 left-1/2 w-1 h-1 bg-chinese-red rounded-full transform -translate-x-1/2 transition-opacity duration-300 ${currentView === item.view ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}></span>
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-stone-800 hover:text-chinese-red transition-colors focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-paper border-b border-stone-200 transition-all duration-300 overflow-hidden ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <div className="px-6 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setView(item.view);
                setIsOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 font-serif text-sm tracking-widest rounded-sm ${
                currentView === item.view
                  ? 'text-chinese-red bg-red-50 font-bold'
                  : 'text-stone-600 hover:text-ink hover:bg-stone-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
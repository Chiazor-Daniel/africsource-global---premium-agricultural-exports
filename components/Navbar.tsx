
import React, { useState, useEffect } from 'react';
import { ViewType } from '../App';

interface NavbarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; view: ViewType }[] = [
    { label: 'Products', view: 'products' },
    { label: 'Impact', view: 'impact' },
    { label: 'Our Team', view: 'team' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNav = (view: ViewType) => {
    setView(view);
    setIsOpen(false);
  };

  // Determine if the navbar should use light text (white) for overlaying dark backgrounds (Home Hero)
  const isOverlay = currentView === 'home' && !scrolled;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'py-3 glass-nav shadow-soft' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => handleNav('home')} className="flex items-center gap-2 group">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 ${isOverlay ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
            <span className="material-icons-round text-2xl">eco</span>
          </div>
          <span className={`text-2xl font-display font-bold tracking-tight transition-colors duration-300 ${isOverlay ? 'text-white' : 'text-primary'}`}>
            AfricSource
          </span>
        </button>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <button 
              key={link.label} 
              onClick={() => handleNav(link.view)} 
              className={`text-sm font-bold transition-all relative group ${
                isOverlay 
                  ? 'text-white/80 hover:text-white' 
                  : currentView === link.view ? 'text-primary' : 'text-zinc-500 hover:text-primary'
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-1 left-0 h-0.5 transition-all ${
                isOverlay ? 'bg-accent' : 'bg-secondary'
              } ${currentView === link.view ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </button>
          ))}
          <button 
            onClick={() => handleNav('contact')} 
            className={`btn-primary py-2 px-6 text-xs transition-all duration-300 ${
              isOverlay 
                ? 'bg-accent text-primary hover:bg-white hover:shadow-xl' 
                : 'bg-primary text-white hover:bg-primary-light shadow-soft'
            }`}
          >
            Partner With Us
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className={`lg:hidden transition-colors ${isOverlay ? 'text-white' : 'text-primary'}`} onClick={() => setIsOpen(!isOpen)}>
          <span className="material-icons-round text-3xl">{isOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t p-8 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <button 
              key={link.label} 
              onClick={() => handleNav(link.view)}
              className={`text-2xl font-display font-medium text-left ${currentView === link.view ? 'text-secondary' : 'text-zinc-800'}`}
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => handleNav('contact')} className="btn-primary w-full py-4 text-lg">
            Partner With Us
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

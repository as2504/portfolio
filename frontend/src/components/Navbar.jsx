import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, MapPin } from 'lucide-react';
import { personalInfo } from '../mock';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', action: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-black/90 backdrop-blur-md border-b border-amber-600/20 shadow-2xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-gradient-to-r from-amber-600 to-orange-500 rounded-full flex items-center justify-center group-hover:shadow-lg group-hover:shadow-amber-500/50 transition-all duration-300">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-amber-200 font-semibold text-lg tracking-wide">Sumit Kumbhkarn</span>
              <div className="flex items-center gap-1 text-xs text-gray-400">
                <MapPin size={10} />
                <span>Software Engineer</span>
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={item.action || (() => scrollToSection(item.id))}
                className="text-gray-300 hover:text-amber-300 font-medium tracking-wide transition-all duration-300 relative group"
              >
                {item.label}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-orange-500 group-hover:w-full transition-all duration-300"></div>
              </button>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <Button
              onClick={() => scrollToSection('contact')}
              className="bg-amber-600/80 hover:bg-amber-600 text-white border-amber-500 px-6 py-2 font-medium tracking-wide transition-all duration-300"
            >
              Let's Connect
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-amber-300 hover:text-amber-200 transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="py-4 space-y-2 border-t border-amber-600/20">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={item.action || (() => scrollToSection(item.id))}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:text-amber-300 hover:bg-amber-900/20 rounded-lg font-medium transition-all duration-300"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-2">
              <Button
                onClick={() => scrollToSection('contact')}
                className="w-full bg-amber-600/80 hover:bg-amber-600 text-white border-amber-500 font-medium tracking-wide transition-all duration-300"
              >
                Let's Connect
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
import React, { useState, useEffect } from 'react';
import { Scale, Menu, X, User } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'home' },
    { name: 'Ask a Question', page: 'ask' },
    { name: 'Find Lawyers', page: 'find-lawyers' },
    { name: 'Legal Topics', page: 'topics' },
    { name: 'Search', page: 'search' },
    { name: 'About', page: 'about' },
    { name: 'How It Works', page: 'how-it-works' },
    { name: 'Contact', page: 'contact' }
  ];

  const handleNavClick = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg shadow-lg py-4' 
          : 'bg-white/90 backdrop-blur-md py-6'
      }`}>
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0B3D2E] to-[#1FAA59] flex items-center justify-center transition-all duration-300">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl text-black transition-colors duration-300">
                  Voice2Law
                </h1>
                <p className="text-xs text-black/70 urdu-text">
                  قانونی معاون
                </p>
              </div>
            </button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                    currentPage === link.page
                      ? 'bg-gradient-to-r from-[#0B3D2E] to-[#1FAA59] text-white shadow-lg'
                      : 'text-black hover:bg-[#E8F5ED]'
                  }`}
                >
                  {link.name}
                </button>
              ))}
              
              {/* Sign In / Sign Up */}
              <div className="ml-4 flex items-center gap-2">
                <button
                  onClick={() => handleNavClick('signin')}
                  className="px-4 py-2 text-black hover:bg-[#E8F5ED] rounded-lg transition-all duration-300"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNavClick('signup')}
                  className="px-4 py-2 bg-gradient-to-r from-[#1FAA59] to-[#0B3D2E] text-white rounded-lg hover:shadow-lg transition-all duration-300 flex items-center gap-2"
                >
                  <User className="w-4 h-4" />
                  <span>Sign Up</span>
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 rounded-lg bg-[#E8F5ED] text-black flex items-center justify-center transition-all duration-300"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden animate-fade-in">
          <div className="absolute inset-0 bg-[#0B3D2E]/95 backdrop-blur-lg" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-20 left-0 right-0 bg-white rounded-b-3xl shadow-2xl animate-slide-down">
            <div className="p-6 space-y-2">
              {navLinks.map((link, index) => (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 animate-fade-in-up ${
                    currentPage === link.page
                      ? 'bg-gradient-to-r from-[#0B3D2E] to-[#1FAA59] text-white shadow-lg'
                      : 'text-black hover:bg-[#E8F5ED]'
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {link.name}
                </button>
              ))}
              
              {/* Mobile Sign In / Sign Up */}
              <div className="pt-4 border-t border-[#0B3D2E]/10 space-y-2">
                <button
                  onClick={() => handleNavClick('signin')}
                  className="w-full text-left px-6 py-4 rounded-xl text-black hover:bg-[#E8F5ED] transition-all duration-300"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleNavClick('signup')}
                  className="w-full text-left px-6 py-4 rounded-xl bg-gradient-to-r from-[#1FAA59] to-[#0B3D2E] text-white shadow-lg transition-all duration-300"
                >
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
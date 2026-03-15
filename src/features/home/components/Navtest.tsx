import React, { useState, useEffect } from 'react';
import { Truck, Menu, X } from 'lucide-react';

interface NavbarProps {
  onMenuToggle?: (isOpen: boolean) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuToggle }) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = (): void => {
    const newState = !isMenuOpen;
    setIsMenuOpen(newState);
    if (onMenuToggle) {
      onMenuToggle(newState);
    }
  };

  const menuItems = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Shop', href: '/shop' },
    { label: 'Contact', href: '/contact' },
    { label: 'New Arrivals', href: '/new-arrivals' },
    { label: 'Sale', href: '/sale' },
    { label: 'Collections', href: '/collections' },
    { label: 'Support', href: '/support' },
  ];

  return (
    <>
      {/* Main Navbar - Sticky */}
      <div 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
        }`}
      >
        {/* Main Navbar Content */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-4">
          {/* Logo */}
          <div className={`text-xl sm:text-2xl font-bold tracking-wider transition-colors ${
            isScrolled ? 'text-gray-800' : 'text-white'
          }`}>
            CALOR'VEHIVE
          </div>

          {/* Search Bar - Hidden on mobile, visible on larger screens */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4 lg:mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search here..."
                className={`w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-1 transition-all ${
                  isScrolled 
                    ? 'border-gray-300 focus:border-gray-400 focus:ring-gray-200 bg-white text-gray-900' 
                    : 'border-white/30 focus:border-white bg-white/10 text-white placeholder-white/70'
                }`}
              />
              <button className="absolute right-3 top-2.5">
                <svg className={`w-5 h-5 ${isScrolled ? 'text-gray-500' : 'text-white/70'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Right Side - Login and Delivery Icon */}
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button className={`text-sm sm:text-base transition-colors ${
              isScrolled ? 'text-gray-700 hover:text-gray-900' : 'text-white hover:text-white/80'
            }`}>
              Log In
            </button>
            
            {/* Delivery Icon - Always visible and sticky */}
            <div className="relative">
              <Truck className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                2
              </span>
            </div>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-1"
              onClick={toggleMenu}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              ) : (
                <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-800' : 'text-white'}`} />
              )}
            </button>
          </div>
        </div>

        {/* Bottom Line (Clickable) - Sticky with navbar */}
        <div 
          className={`relative cursor-pointer group hidden md:block transition-all ${
            isScrolled ? 'bg-gray-100' : 'bg-transparent'
          }`}
          onClick={toggleMenu}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              toggleMenu();
            }
          }}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          <div className={`h-0.5 w-full ${
            isScrolled ? 'bg-gray-200' : 'bg-white/30'
          }`}></div>
          <div className="absolute inset-0 flex justify-center">
            <div className={`w-16 h-1 transition-colors ${
              isScrolled 
                ? 'bg-gray-400 group-hover:bg-gray-600' 
                : 'bg-white/50 group-hover:bg-white'
            }`}></div>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      {isMenuOpen && (
        <div className="fixed top-[72px] left-0 right-0 bg-white shadow-lg z-40 animate-slideDown md:top-[88px]">
          <div className="container mx-auto px-4 sm:px-6 py-4">
            {/* Mobile search - visible only in menu on mobile */}
            <div className="md:hidden mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search here..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-gray-400"
                />
                <button className="absolute right-3 top-2.5">
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Menu</h3>
              <button 
                onClick={toggleMenu} 
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
              {menuItems.map((item, index) => (
                <li key={index}>
                  <a 
                    href={item.href} 
                    className="block p-3 hover:bg-gray-100 rounded-lg transition-colors text-gray-700 hover:text-gray-900"
                    onClick={toggleMenu}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Spacer to prevent content from hiding under fixed navbar */}
      <div className="h-[72px] md:h-[88px]"></div>
    </>
  );
};

export default Navbar;
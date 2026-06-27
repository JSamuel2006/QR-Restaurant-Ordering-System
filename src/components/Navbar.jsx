import React, { useState, useEffect } from 'react';
import { FiShoppingCart, FiMenu, FiX, FiMapPin } from 'react-icons/fi';
import { FaLeaf } from 'react-icons/fa';

export default function Navbar({ cartCount, onCartClick, currentTab, setCurrentTab }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: "Today's Specials", href: '#specials' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (href) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
      isScrolled 
        ? 'glass shadow-md py-3 border-b border-gray-100' 
        : 'bg-white py-4 border-b border-gray-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Name */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleLinkClick('#home')}>
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white shadow-md shadow-primary/20">
              <FaLeaf className="text-xl" />
            </div>
            <div>
              <span className="font-sans font-bold text-xl tracking-tight text-gray-900 flex items-center gap-1">
                The Green <span className="text-secondary">Olive</span>
              </span>
              <div className="flex items-center gap-1 text-[10px] text-gray-500 font-medium">
                <FiMapPin className="text-primary" /> Table 12
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="text-gray-600 hover:text-secondary font-medium transition-colors duration-200 text-sm cursor-pointer"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Cart Icon & Actions */}
          <div className="flex items-center gap-4">
            {/* View Chef Dashboard Link (For UI traversal) */}
            <a 
              href="#/chef"
              onClick={() => setCurrentTab('chef')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 border border-primary/20 text-xs font-semibold rounded-full text-primary hover:bg-primary/5 transition-all duration-200"
            >
              Chef Dashboard
            </a>

            {/* Shopping Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2.5 rounded-full bg-bg-light text-primary hover:bg-primary hover:text-white transition-all duration-300 shadow-sm cursor-pointer"
              aria-label="Open Cart"
            >
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5.5 h-5.5 bg-secondary text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-xl text-gray-600 hover:text-primary hover:bg-bg-light focus:outline-none transition-all duration-200 cursor-pointer"
              >
                {isOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-b border-gray-100 animate-fadeIn">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleLinkClick(link.href)}
                className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-gray-700 hover:bg-primary/5 hover:text-primary transition-all duration-200 cursor-pointer"
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-gray-100 px-4">
              <a 
                href="#/chef"
                onClick={() => {
                  setIsOpen(false);
                  setCurrentTab('chef');
                }}
                className="w-full inline-flex items-center justify-center px-4 py-3 bg-primary text-white font-medium rounded-xl hover:bg-primary-hover shadow-md shadow-primary/10 transition-all duration-200"
              >
                Chef Dashboard
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Navigation: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.href.substring(1));
      let current = '';
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            current = section;
            break;
          }
        }
      }
      
      if (current && current !== activeSection) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Call once to set initial state
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection, navItems]);

  const scrollToSection = (href: string) => {
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 70;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-gray-900/90 backdrop-blur-lg border-b border-orange-500/30' 
        : 'bg-gray-900/70 backdrop-blur-lg border-b border-orange-500/30'
    }`}>
      <div className="container mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className={`text-gray-300 hover:text-orange-400 px-4 py-2 rounded-md transition-colors duration-200 relative ${
                  activeSection === item.href.substring(1) ? 'text-cyan-400' : ''
                }`}
              >
                {item.label}
                {activeSection === item.href.substring(1) && (
                  <div className="absolute bottom-0 left-1/2 w-8 h-0.5 bg-gradient-to-r from-orange-400 to-yellow-400 transform -translate-x-1/2"></div>
                )}
              </button>
            ))}
            <div className="relative ml-4 group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600/50 to-yellow-600/50 rounded-lg blur opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
              <button className="px-4 py-2 bg-gradient-to-r from-orange-900/90 to-yellow-900/90 rounded-lg text-white text-sm font-medium relative z-10 flex items-center justify-center gap-2 group-hover:from-orange-800/90 group-hover:to-yellow-800/90 transition-all duration-300">
                <span className="bg-gradient-to-r from-gray-300 to-gray-300 bg-clip-text text-transparent">Connect</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="relative w-10 h-10 focus:outline-none group"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-orange-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              ) : (
                <Menu className="w-6 h-6 text-orange-400 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'h-auto opacity-100' : 'h-0 opacity-0 overflow-hidden'
        }`}>
          <div className="pt-2 pb-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="block w-full text-left text-gray-300 hover:text-orange-400 hover:bg-gray-800/50 px-4 py-2 rounded-md transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 pt-2">
              <button className="w-full px-4 py-2 bg-gradient-to-r from-orange-700 to-yellow-700 rounded-lg text-white text-sm font-medium flex items-center justify-center gap-2 hover:from-orange-600 hover:to-yellow-600 transition-all duration-300">
                <span className="bg-gradient-to-r from-gray-300 to-gray-300 bg-clip-text text-transparent">Connect</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
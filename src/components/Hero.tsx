import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20">
      <div className="container mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-3xl"></div>
            <div className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-orange-400 via-orange-300 to-yellow-400 bg-clip-text text-transparent pb-2 relative">
              Futuristic UI, Zero Hassle
            </div>
          </div>
          <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mb-8">
            A modern design system for creators who demand beauty and performance.
          </p>
          <div className="flex gap-4 flex-wrap justify-center">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600/50 to-yellow-600/50 rounded-lg blur opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
              <button className="px-6 py-3 bg-gradient-to-r from-orange-900/90 to-yellow-900/90 rounded-lg text-white text-base font-medium relative z-10 flex items-center justify-center gap-2 group-hover:from-ornage-800/90 group-hover:to-yellow-800/90 transition-all duration-300 transform group-hover:scale-105 group-active:scale-95">
                <span className="bg-gradient-to-r from-gray-300 to-indigo-300 bg-clip-text text-transparent">Get Started</span>
              </button>
            </div>
            <button className="px-6 py-3 bg-transparent border border-orange-500/30 rounded-lg text-gray-400 text-base font-medium flex items-center justify-center gap-2 hover:bg-orange-900/10 hover:border-ornage-500/50 transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce-slow cursor-pointer" onClick={scrollToAbout}>
        <ChevronDown className="w-6 h-6 text-orange-400" />
      </div>
    </section>
  );
};

export default Hero;
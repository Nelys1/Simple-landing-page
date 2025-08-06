import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="min-h-screen flex items-center relative py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <div className="text-xs text-orange-400 tracking-widest uppercase mb-1">About Our Technology</div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-400 to-gray-400 bg-clip-text text-transparent">Next Generation UI</div>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-xl blur-sm group-hover:bg-orange-500/30 transition-all duration-500"></div>
              <div className="relative bg-gray-900/70 backdrop-blur-lg border border-orange-500/20 p-6 rounded-xl shadow-xl group-hover:border-orange-500/40 transition-all duration-300">
                <div className="flex flex-col">
                  <div className="font-medium text-xl text-white mb-3">Futuristic Design Approach</div>
                  <p className="text-gray-400">Our design system uses cutting-edge techniques like glassmorphism, subtle gradients, and neon accents to create interfaces that feel like they're from the future.</p>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-yellow-500/20 rounded-xl blur-sm group-hover:bg-orange-500/30 transition-all duration-500"></div>
              <div className="relative bg-gray-900/70 backdrop-blur-lg border border-orange-500/20 p-6 rounded-xl shadow-xl group-hover:border-orange-500/40 transition-all duration-300">
                <div className="flex flex-col">
                  <div className="font-medium text-xl text-white mb-3">Advanced User Experience</div>
                  <p className="text-gray-400">Every interaction is carefully crafted to provide fluid transitions, intuitive feedback, and a seamless browsing experience across all devices.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
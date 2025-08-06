import React from 'react';

const Portfolio: React.FC = () => {
  const projects = [
    {
      title: "Shopify Dashboard",
      description: "Futuristic e-commerce analytics interface with real-time data visualization",
      gradient: "from-orange-600/80 to-yellow-600/80"
    },
    {
      title: "AREA", 
      description: "Smart home automation platform for efficient energy management",
      gradient: "from-cyan-600/80 to-indigo-600/80"
    },
    {
      title: "Soul Connect",
      description: "Social media platform for connecting with like-minded individuals",
      gradient: "from-red-600/80 to-red-600/80"
    },
    {
      title: "Ecom Africa Pro",
      description: "Online marketplace for buying and selling African products",
      gradient: "from-cyan-600/80 to-blue-600/80"
    }
  ];

  return (
    <section id="portfolio" className="min-h-screen flex items-center relative py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <div className="text-xs text-orange-400 tracking-widest uppercase mb-1">Our Work</div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-400 to-gray-400 bg-clip-text text-transparent">Featured Projects</div>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="relative group overflow-hidden rounded-xl cursor-pointer">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-90 transition-all duration-300 z-10 flex items-center justify-center`}>
                  <div className="text-center p-4 transform translate-y-8 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-xl font-medium text-white mb-2">{project.title}</div>
                    <p className="text-gray-200 mb-4">{project.description}</p>
                    <button className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded text-white hover:bg-white/30 transition-colors duration-300">
                      View Details
                    </button>
                  </div>
                </div>
                <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center">
                  <div className="text-cyan-400/30 font-medium">Project Image {index + 1}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
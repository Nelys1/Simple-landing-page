import React from 'react';
import { Palette, Code, Monitor, ArrowRight } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      icon: <Palette className="w-5 h-5 text-orange-300" />,
      title: "UI Design",
      description: "Create stunning user interfaces with our futuristic design components and templates.",
      colorScheme: "orange",
      link: "#"
    },
    {
      icon: <Code className="w-5 h-5 text-orange-300" />,
      title: "Development",
      description: "Turn designs into functional websites with our clean, optimized code implementation.",
      colorScheme: "orange",
      link: "#"
    },
    {
      icon: <Monitor className="w-5 h-5 text-orange-300" />,
      title: "UX Research",
      description: "Improve user experience through data-driven insights and comprehensive user testing.",
      colorScheme: "orange",
      link: "#"
    }
  ];

  const getColorClasses = (scheme: string) => {
    const colors = {
      orange: {
        bg: "bg-orange-500/5",
        border: "border-orange-500/20",
        borderHover: "group-hover:border-orange-500/40",
        iconBg: "bg-orange-900/60",
        iconBgHover: "group-hover:bg-orange-800/70",
        text: "text-orange-300",
        textHover: "group-hover:text-orange-200",
        link: "text-orange-400 hover:text-orange-300"
      },
      purple: {
        bg: "bg-purple-500/5",
        border: "border-purple-500/20",
        borderHover: "group-hover:border-purple-500/40",
        iconBg: "bg-purple-900/60",
        iconBgHover: "group-hover:bg-purple-800/70",
        text: "text-purple-300",
        textHover: "group-hover:text-purple-200",
        link: "text-purple-400 hover:text-purple-300"
      },
      cyan: {
        bg: "bg-cyan-500/5",
        border: "border-cyan-500/20",
        borderHover: "group-hover:border-cyan-500/40",
        iconBg: "bg-cyan-900/60",
        iconBgHover: "group-hover:bg-cyan-800/70",
        text: "text-cyan-300",
        textHover: "group-hover:text-cyan-200",
        link: "text-cyan-400 hover:text-cyan-300"
      }
    };
    return colors[scheme as keyof typeof colors];
  };

  return (
    <section id="services" className="min-h-screen flex items-center relative py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <div className="text-xs text-orange-400 tracking-widest uppercase mb-1">What We Offer</div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-400 to-gray-400 bg-clip-text text-transparent">Our Services</div>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const colors = getColorClasses(service.colorScheme);
              return (
                <div key={index} className="relative group">
                  <div className={`absolute inset-0 ${colors.bg} rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity`}></div>
                  <div className={`bg-gradient-to-br from-gray-900 to-gray-950 border ${colors.border} rounded-lg p-6 relative z-10 h-full ${colors.borderHover} transition-all duration-300`}>
                    <div className="flex flex-col h-full">
                      <div className="flex items-center mb-4">
                        <div className={`w-10 h-10 rounded ${colors.iconBg} flex items-center justify-center mr-3 ${colors.iconBgHover} transition-colors`}>
                          {service.icon}
                        </div>
                        <div className={`font-medium text-lg ${colors.text} ${colors.textHover} transition-colors`}>
                          {service.title}
                        </div>
                      </div>
                      <p className="text-gray-400 mb-4">{service.description}</p>
                      <a href={service.link} className={`mt-auto ${colors.link} inline-flex items-center`}>
                        Learn more
                        <ArrowRight className="w-4 h-4 ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
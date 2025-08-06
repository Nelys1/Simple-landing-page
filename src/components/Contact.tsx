import React, { useState } from 'react';
import { MapPin, Mail, Phone, Twitter, Instagram, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <section id="contact" className="min-h-screen flex items-center relative py-20">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block mb-3">
              <div className="text-xs text-orange-400 tracking-widest uppercase mb-1">Get In Touch</div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-400 to-gray-400 bg-clip-text text-transparent">Contact Us</div>
            </div>
            <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2">
              <div className="bg-gray-900/70 backdrop-blur-lg border border-yellow-500/20 p-6 rounded-xl shadow-xl">
                <div className="text-xl font-medium text-white mb-4">Contact Information</div>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <MapPin className="w-5 h-5 text-orange-400 mt-1 mr-3" />
                    <div>
                      <div className="text-sm text-gray-400">Address</div>
                      <div className="text-white">Sème kpodji, Ablangandan</div>
                      <div className="text-white">Sékandji, CA 94103</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-5 h-5 text-orange-400 mt-1 mr-3" />
                    <div>
                      <div className="text-sm text-gray-400">Email</div>
                      <a href="mailto:info@futurenav.com" className="text-white hover:text-orange-400 transition-colors">
                        bryansambieni19@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Phone className="w-5 h-5 text-orange-400 mt-1 mr-3" />
                    <div>
                      <div className="text-sm text-gray-400">Phone</div>
                      <a href="tel:+14155552671" className="text-white hover:text-orange-400 transition-colors">
                        +229 51739336
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <div className="text-white mb-2">Follow Us</div>
                  <div className="flex space-x-3">
                    <a href="#" className="w-8 h-8 rounded-full bg-yellow-900/50 flex items-center justify-center text-white hover:bg-yellow-800 transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 rounded-full bg-yellow-900/50 flex items-center justify-center text-white hover:bg-yellow-800 transition-colors">
                      <Instagram className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-8 h-8 rounded-full bg-yellow-900/50 flex items-center justify-center text-white hover:bg-yellow-800 transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3">
              <div className="bg-gray-900/70 backdrop-blur-lg border border-yellow-500/20 p-6 rounded-xl shadow-xl">
                <div className="text-xl font-medium text-white mb-4">Send us a message</div>
                <form onSubmit={handleSubmit}>
                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label htmlFor="name" className="block text-sm text-gray-400 mb-1">Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800/50 border border-gray-700 focus:border-orange-500 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm text-gray-400 mb-1">Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full bg-gray-800/50 border border-gray-700 focus:border-orange-500 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label htmlFor="subject" className="block text-sm text-gray-400 mb-1">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800/50 border border-gray-700 focus:border-orange-500 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors"
                    />
                  </div>
                  <div className="mb-6">
                    <label htmlFor="message" className="block text-sm text-gray-400 mb-1">Message</label>
                    <textarea 
                      id="message" 
                      rows={4} 
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-gray-800/50 border border-gray-700 focus:border-orange-500 rounded-lg py-2 px-3 text-white focus:outline-none focus:ring-1 focus:ring-orange-500/50 transition-colors resize-none"
                    />
                  </div>
                  <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600/50 to-yellow-600/50 rounded-lg blur opacity-75 group-hover:opacity-100 transition-all duration-500"></div>
                    <button 
                      type="submit" 
                      className="w-full px-6 py-3 bg-gradient-to-r from-orange-900/90 to-yellow-900/90 rounded-lg text-white text-base font-medium relative z-10 flex items-center justify-center gap-2 group-hover:from-orange-800/90 group-hover:to-yellow-800/90 transition-all duration-300"
                    >
                      <span className="bg-gradient-to-r from-orange-300 to-yellow-300 bg-clip-text text-transparent">Send Message</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
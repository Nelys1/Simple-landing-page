import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundElements from './components/BackgroundElements';

function App() {
  return (
    <div className="bg-black text-white font-space overflow-x-hidden">
      <BackgroundElements />
      <Navigation />
      <main>
        <Hero />
         
        <About />
        {/*<Services />
        <Portfolio />
        <Contact /> */}
      </main>
      {/* <Footer /> */}
    </div>
  );
}

export default App;
import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const scrollToPackages = () => {
    const section = document.getElementById('packages');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/3573382/pexels-photo-3573382.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080"
          alt="Dubai Desert Safari"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 
          className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up"
          style={{ fontFamily: 'Playfair Display' }}
        >
          Experience the Magic of
          <span className="text-amber-400 block mt-2">Dubai Desert Safari</span>
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 animate-fade-in-up animation-delay-300 max-w-2xl mx-auto">
          Adventure Awaits – Book Your Unforgettable Journey Today!
        </p>
        
        <button
          onClick={scrollToPackages}
          className="group bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-600 flex items-center mx-auto"
        >
          Explore Tours
          <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
        </button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
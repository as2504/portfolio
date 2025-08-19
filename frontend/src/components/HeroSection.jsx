import React from 'react';
import { Button } from './ui/button';
import { ArrowDown, MapPin } from 'lucide-react';
import ParticleEffect from './ParticleEffect';
import { personalInfo } from '../mock';

const HeroSection = () => {
  const scrollToNext = () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1718886723864-9ef3be5cfc60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxkdW5lJTIwZGVzZXJ0fGVufDB8fHx8MTc1NTU5Mjg5MXww&ixlib=rb-4.1.0&q=85)',
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70"></div>
      </div>
      
      {/* Spice Particles */}
      <ParticleEffect density={80} color="#D4AF37" />
      
      {/* Content */}
      <div className="relative z-20 text-center text-white px-6 max-w-4xl mx-auto">
        {/* Location */}
        <div className="flex items-center justify-center gap-2 mb-6 opacity-80">
          <MapPin size={16} className="text-amber-400" />
          <span className="text-sm tracking-wider font-light">{personalInfo.location}</span>
        </div>
        
        {/* Main Title */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-bold mb-6 leading-none">
          <span className="block font-serif tracking-wide sm:tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
            SUMIT
          </span>
          <span className="block font-serif tracking-wide sm:tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-400">
            KUMBHKARN
          </span>
        </h1>
        
        {/* Subtitle */}
        <p className="text-lg sm:text-xl md:text-2xl font-light mb-4 text-amber-100 tracking-wide">
          {personalInfo.title}
        </p>
        
        {/* Tagline */}
        <p className="text-base sm:text-lg md:text-xl mb-12 text-gray-300 max-w-2xl mx-auto font-light italic px-4">
          "{personalInfo.tagline}"
        </p>
        
        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-amber-600/80 hover:bg-amber-600 text-white border-amber-500 px-8 py-3 text-lg font-medium tracking-wide transition-all duration-300"
            onClick={scrollToNext}
          >
            Explore the Universe
          </Button>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <button 
          onClick={scrollToNext}
          className="animate-bounce text-amber-400 hover:text-amber-300 transition-colors duration-300"
        >
          <ArrowDown size={32} />
        </button>
      </div>
      
      {/* Architectural Elements - Subtle geometric overlays */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg width="100%" height="120" className="text-amber-900/20">
          <polygon points="0,120 200,80 400,100 600,70 800,90 1000,60 1200,80 1400,50 1600,70 1920,40 1920,120" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
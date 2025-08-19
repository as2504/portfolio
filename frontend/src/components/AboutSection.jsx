import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { personalInfo, skills } from '../mock';

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1718886723866-99c2835c1aee?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwyfHxkdW5lJTIwZGVzZXJ0fGVufDB8fHx8MTc1NTU5Mjg5MXww&ixlib=rb-4.1.0&q=85)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/90 to-orange-900/90"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="text-white space-y-8">
            <div>
              <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
                The Journey
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mb-8"></div>
            </div>
            
            <p className="text-xl leading-relaxed text-gray-200 font-light">
              {personalInfo.bio}
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-amber-300">Core Technologies</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.languages.slice(0, 5).map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-amber-800/50 text-amber-100 border-amber-600 px-4 py-2 text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-amber-300">Frameworks & Tools</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.frameworks.slice(0, 6).map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="bg-orange-800/50 text-orange-100 border-orange-600 px-4 py-2 text-sm"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Stats/Info Cards */}
          <div className="space-y-6">
            <Card className="bg-black/40 backdrop-blur-sm border-amber-600/30">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-400 mb-2">5+</div>
                  <div className="text-gray-300 font-light">Years of Experience</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-black/40 backdrop-blur-sm border-amber-600/30">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-orange-400 mb-2">50+</div>
                  <div className="text-gray-300 font-light">Projects Delivered</div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-black/40 backdrop-blur-sm border-amber-600/30">
              <CardContent className="p-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-amber-300 mb-2">∞</div>
                  <div className="text-gray-300 font-light">Lines of Innovation</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
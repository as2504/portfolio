import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';
import { education } from '../mock';

const EducationSection = () => {
  return (
    <section id="education" className="relative py-24 px-6">
      {/* Background with overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gray-900 to-black"></div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
            Academy of Knowledge
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            In the great libraries of learning, wisdom was gathered like spice from the desert sands.
          </p>
        </div>

        {/* Education Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <Card 
              key={edu.id} 
              className="group bg-gradient-to-br from-amber-900/20 to-orange-900/20 backdrop-blur-sm border-amber-600/40 hover:border-amber-500/60 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-500/20"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-600/20 rounded-full group-hover:bg-amber-600/30 transition-colors">
                    <GraduationCap className="w-6 h-6 text-amber-400" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-2xl font-semibold text-amber-200 mb-2 group-hover:text-amber-100 transition-colors">
                      {edu.degree}
                    </CardTitle>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-orange-300">
                        <MapPin className="w-4 h-4" />
                        <span className="font-medium">{edu.school}</span>
                      </div>
                      <div className="flex items-center gap-2 text-amber-400">
                        <Calendar className="w-4 h-4" />
                        <span className="font-medium">{edu.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <p className="text-gray-300 leading-relaxed">
                  {edu.description}
                </p>
              </CardContent>

              {/* Decorative element */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </Card>
          ))}
        </div>

        {/* Achievement Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-400 mb-2">2</div>
            <div className="text-gray-400 text-sm tracking-wide">Degrees Earned</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">4.0</div>
            <div className="text-gray-400 text-sm tracking-wide">GPA Achievement</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-amber-300 mb-2">12+</div>
            <div className="text-gray-400 text-sm tracking-wide">Certifications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-300 mb-2">∞</div>
            <div className="text-gray-400 text-sm tracking-wide">Learning Journey</div>
          </div>
        </div>
      </div>

      {/* Subtle particle effect overlay */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-orange-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-2/3 w-1.5 h-1.5 bg-amber-300 rounded-full animate-pulse delay-500"></div>
      </div>
    </section>
  );
};

export default EducationSection;
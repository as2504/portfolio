import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Building, Calendar } from 'lucide-react';
import { experience } from '../mock';

const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-24 px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1718886723865-78d9cffd2672?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwzfHxkdW5lJTIwZGVzZXJ0fGVufDB8fHx8MTc1NTU5Mjg5MXww&ixlib=rb-4.1.0&q=85)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/90 via-amber-900/85 to-orange-900/90"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
            The Path Traversed
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-200 max-w-3xl mx-auto font-light">
            Each role has been a stepping stone across the vast dunes of technology, building expertise and wisdom.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          {experience.map((job, index) => (
            <div key={job.id} className="flex flex-col lg:flex-row gap-8 group">
              {/* Timeline Line - Desktop */}
              <div className="hidden lg:flex flex-col items-center">
                <div className="w-4 h-4 bg-amber-500 rounded-full border-4 border-amber-300 shadow-lg"></div>
                {index < experience.length - 1 && (
                  <div className="w-1 h-32 bg-gradient-to-b from-amber-500 to-orange-600 mt-4"></div>
                )}
              </div>

              {/* Content Card */}
              <Card className="flex-1 bg-black/50 backdrop-blur-sm border-amber-600/40 hover:border-amber-500/60 transition-all duration-500 group-hover:bg-black/60">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-2xl font-semibold text-amber-200 mb-2">
                        {job.title}
                      </CardTitle>
                      <div className="flex items-center gap-2 text-orange-300">
                        <Building className="w-4 h-4" />
                        <span className="font-medium">{job.company}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-amber-400 bg-amber-900/30 px-4 py-2 rounded-full">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">{job.duration}</span>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-gray-300 leading-relaxed text-lg">
                    {job.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {job.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex}
                        variant="secondary"
                        className="bg-amber-800/40 text-amber-200 border-amber-600/50 hover:bg-amber-700/50 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 text-amber-400">
            <div className="w-12 h-1 bg-gradient-to-r from-transparent to-amber-500"></div>
            <span className="text-sm font-light tracking-widest">CONTINUING THE JOURNEY</span>
            <div className="w-12 h-1 bg-gradient-to-l from-transparent to-amber-500"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
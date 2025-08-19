import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, Github, Star } from 'lucide-react';
import { projects } from '../mock';

const ProjectsSection = () => {
  const [filter, setFilter] = useState('all');
  const filteredProjects = filter === 'all' ? projects : projects.filter(project => project.featured);

  return (
    <section id="projects" className="relative py-24 px-6">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/33481324/pexels-photo-33481324.jpeg)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/80"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
            Digital Artifacts
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            Like the ancient technologies scattered across Arrakis, each project tells a story of innovation and discovery.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center mb-12 gap-4">
          <Button
            onClick={() => setFilter('all')}
            variant={filter === 'all' ? 'default' : 'outline'}
            className={filter === 'all' 
              ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-500' 
              : 'border-amber-600 text-amber-300 hover:bg-amber-600/20'
            }
          >
            All Projects
          </Button>
          <Button
            onClick={() => setFilter('featured')}
            variant={filter === 'featured' ? 'default' : 'outline'}
            className={filter === 'featured' 
              ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-500' 
              : 'border-amber-600 text-amber-300 hover:bg-amber-600/20'
            }
          >
            <Star className="w-4 h-4 mr-2" />
            Featured
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group bg-black/60 backdrop-blur-sm border-amber-600/30 hover:border-amber-500/50 transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                {project.featured && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-amber-600 text-white">
                      <Star className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-amber-200 group-hover:text-amber-100 transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-300 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      variant="secondary"
                      className="bg-orange-900/50 text-orange-200 border-orange-700/50"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3 pt-4">
                  <Button
                    size="sm"
                    className="bg-amber-700/70 hover:bg-amber-700 text-white flex-1"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-amber-600 text-amber-300 hover:bg-amber-600/20 flex-1"
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Architectural decorative element */}
      <div className="absolute bottom-0 left-0 right-0 z-5">
        <svg width="100%" height="60" className="text-amber-900/10">
          <polygon points="0,60 100,40 200,50 300,30 400,45 500,25 600,40 700,20 800,35 900,15 1000,30 1100,10 1200,25 1300,5 1400,20 1500,0 1920,0 1920,60" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default ProjectsSection;
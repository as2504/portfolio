import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Mail, Linkedin, Github, Send, MapPin, Phone } from 'lucide-react';
import ParticleEffect from './ParticleEffect';
import { personalInfo } from '../mock';
import { useToast } from '../hooks/use-toast';

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Message Sent!",
      description: "Your message has been transmitted across the galaxy. I'll respond soon.",
    });
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1718886723864-9ef3be5cfc60?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODB8MHwxfHNlYXJjaHwxfHxkdW5lJTIwZGVzZXJ0fGVufDB8fHx8MTc1NTU5Mjg5MXww&ixlib=rb-4.1.0&q=85)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/60"></div>
      </div>

      {/* Particles */}
      <ParticleEffect density={60} color="#D4AF37" />
      
      <div className="relative z-20 max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-orange-300">
            Establish Contact
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            Send your message across the digital dunes. Whether you seek collaboration or simply wish to connect, all communications are welcome.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-black/60 backdrop-blur-sm border-amber-600/40">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-amber-200 flex items-center gap-3">
                <Send className="w-6 h-6" />
                Send a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="bg-amber-900/20 border-amber-600/50 text-white placeholder:text-gray-400 focus:border-amber-500"
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="bg-amber-900/20 border-amber-600/50 text-white placeholder:text-gray-400 focus:border-amber-500"
                  />
                </div>
                <Input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className="bg-amber-900/20 border-amber-600/50 text-white placeholder:text-gray-400 focus:border-amber-500"
                />
                <Textarea
                  name="message"
                  placeholder="Your message..."
                  rows={6}
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  className="bg-amber-900/20 border-amber-600/50 text-white placeholder:text-gray-400 focus:border-amber-500 resize-none"
                />
                <Button 
                  type="submit" 
                  className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 text-lg font-medium transition-all duration-300"
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <Card className="bg-black/60 backdrop-blur-sm border-amber-600/40">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold text-amber-200">
                  Connect Directly
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-lg bg-amber-900/20 hover:bg-amber-900/30 transition-colors group"
                >
                  <Mail className="w-6 h-6 text-amber-400 group-hover:text-amber-300" />
                  <div>
                    <div className="font-medium text-white">Email</div>
                    <div className="text-gray-300 text-sm">{personalInfo.email}</div>
                  </div>
                </a>

                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-blue-900/20 hover:bg-blue-900/30 transition-colors group"
                >
                  <Linkedin className="w-6 h-6 text-blue-400 group-hover:text-blue-300" />
                  <div>
                    <div className="font-medium text-white">LinkedIn</div>
                    <div className="text-gray-300 text-sm">Professional Network</div>
                  </div>
                </a>

                <a 
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-lg bg-gray-900/20 hover:bg-gray-900/30 transition-colors group"
                >
                  <Github className="w-6 h-6 text-gray-400 group-hover:text-gray-300" />
                  <div>
                    <div className="font-medium text-white">GitHub</div>
                    <div className="text-gray-300 text-sm">Code Repository</div>
                  </div>
                </a>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="bg-black/60 backdrop-blur-sm border-amber-600/40">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <MapPin className="w-6 h-6 text-amber-400" />
                  <div>
                    <div className="font-medium text-white">Based in</div>
                    <div className="text-gray-300">{personalInfo.location}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-amber-600/30 text-center">
          <p className="text-gray-400 mb-4">
            Built with the power of the spice and modern web technologies
          </p>
          <p className="text-sm text-gray-500">
            © 2025 {personalInfo.name}. All rights reserved across the known universe.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
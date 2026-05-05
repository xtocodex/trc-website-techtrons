import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Calendar, Code, CheckCircle, Clock, ArrowRight, ExternalLink } from "lucide-react";
import { projects } from "../data/mock";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const getStatusIcon = (status) => {
    return status === "Completed" ? CheckCircle : Clock;
  };

  const getStatusColor = (status) => {
    return status === "Completed" ? "text-green-400" : "text-yellow-400";
  };

  const handleViewAllProjects = () => {
    navigate('/projects');
  };

  const handleProjectClick = (projectId) => {
    navigate('/projects', { state: { highlightProject: projectId } });
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-black relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1486881809698-a59614a9ac7e?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxmdXR1cmlzdGljfGVufDB8fHx8MTc1NzYxOTQyMXww&ixlib=rb-4.1.0&q=85')] bg-cover bg-center opacity-5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Our Projects
              </span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto mb-8"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our innovative projects that push the boundaries of robotics, AI, and automation. 
              Each project represents our commitment to practical learning and real-world problem solving.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {projects.slice(0, 4).map((project, index) => {
              const StatusIcon = getStatusIcon(project.status);
              return (
                <Card 
                  key={project.id}
                  className={`group bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 hover:border-cyan-400/50 transition-all duration-500 hover:transform hover:scale-105 cursor-pointer ${
                    isVisible ? 'animate-fade-in-up' : ''
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                  onClick={() => handleProjectClick(project.id)}
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 flex-1">
                        {project.title}
                      </CardTitle>
                      <div className="flex items-center ml-4">
                        <StatusIcon className={`w-5 h-5 ${getStatusColor(project.status)}`} />
                      </div>
                    </div>
                    
                    {/* Status and Year */}
                    <div className="flex items-center gap-3 mt-2">
                      <Badge 
                        variant={project.status === "Completed" ? "default" : "secondary"}
                        className={`${
                          project.status === "Completed" 
                            ? "bg-green-400/20 text-green-400 border-green-400/30" 
                            : "bg-yellow-400/20 text-yellow-400 border-yellow-400/30"
                        }`}
                      >
                        {project.status}
                      </Badge>
                      <div className="flex items-center text-gray-400 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {project.year}
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-gray-300 leading-relaxed mb-4 group-hover:text-gray-200 transition-colors duration-300">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <Code className="w-4 h-4 text-cyan-400 mr-2" />
                        <span className="text-sm font-semibold text-cyan-400">Technologies:</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.slice(0, 3).map((tech, techIndex) => (
                          <Badge 
                            key={techIndex}
                            variant="outline"
                            className="border-gray-600 text-gray-300 hover:border-cyan-400 hover:text-cyan-400 transition-colors duration-300"
                          >
                            {tech}
                          </Badge>
                        ))}
                        {project.tech.length > 3 && (
                          <Badge 
                            variant="outline"
                            className="border-gray-600 text-gray-400"
                          >
                            +{project.tech.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Click to view more */}
                    <div className="mt-4 text-center">
                      <div className="flex items-center justify-center text-cyan-400 text-sm font-semibold group-hover:translate-x-1 transition-transform duration-300">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        <span>View Full Details</span>
                      </div>
                    </div>
                  </CardContent>

                  {/* Glow Effect */}
                  <div className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-2xl shadow-cyan-500/10"></div>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="inline-flex flex-col items-center p-8 rounded-2xl bg-gradient-to-r from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50">
              <h3 className="text-2xl font-bold text-white mb-4">Explore All Our Projects</h3>
              <p className="text-gray-300 mb-6 max-w-2xl">
                Dive deeper into our innovative robotics solutions. From concept to deployment, 
                discover the full journey of each project with detailed documentation, images, and technical insights.
              </p>
              <Button 
                size="lg"
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white px-8 py-3 text-lg border-0 shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 group"
                onClick={handleViewAllProjects}
              >
                <ExternalLink className="mr-2 w-5 h-5" />
                View All Projects
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <div className="text-gray-400 text-sm mt-3">
                • {projects.length} innovative projects • Detailed documentation • Live demos
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
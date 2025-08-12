import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink, Calendar, Star } from "lucide-react";

const Projects = ({ data }) => {
  const handleLinkClick = (url) => {
    if (url && url !== "#") {
      window.open(url, "_blank");
    } else {
      console.log("Link will be available once backend is connected");
    }
  };

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Featured Projects</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A showcase of my key projects demonstrating expertise in IoT, Machine Learning, and Full-Stack Development
          </p>
        </div>

        <div className="grid lg:grid-cols-1 gap-8">
          {data?.map((project) => (
            <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-slate-200">
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <CardTitle className="text-2xl text-slate-900 group-hover:text-slate-700 transition-colors">
                        {project.title}
                      </CardTitle>
                      {project.featured && (
                        <Badge className="bg-yellow-100 text-yellow-800 border-yellow-200">
                          <Star className="w-3 h-3 mr-1" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2 text-slate-500 mb-4">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{project.duration}</span>
                    </div>
                    
                    <p className="text-slate-700 text-lg leading-relaxed mb-4">
                      {project.description}
                    </p>
                  </div>
                  
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleLinkClick(project.github)}
                      className="hover:bg-slate-50"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleLinkClick(project.demo)}
                      className="hover:bg-slate-50"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-6">
                  {/* Technologies */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary"
                          className="bg-slate-100 text-slate-700 hover:bg-slate-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Key Highlights */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-3">Key Highlights</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-slate-900 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-700">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="bg-slate-50 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">Interested in My Work?</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                I'm always excited to discuss my projects in detail and explore collaboration opportunities. 
                Let's connect and build something amazing together!
              </p>
              <Button 
                size="lg"
                onClick={() => {
                  const element = document.querySelector("#contact");
                  if (element) element.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-slate-900 hover:bg-slate-800 text-white"
              >
                Get In Touch
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Projects;
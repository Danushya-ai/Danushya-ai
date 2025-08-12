import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Linkedin, Mail, Phone } from "lucide-react";

const Hero = ({ data }) => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const downloadResume = () => {
    // This will be implemented when we add backend
    console.log("Download resume clicked");
  };

  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Profile Image Placeholder */}
          <div className="w-32 h-32 bg-slate-300 rounded-full mx-auto mb-8 flex items-center justify-center">
            <span className="text-4xl font-bold text-slate-600">
              {data?.name?.charAt(0) || "D"}
            </span>
          </div>

          {/* Main Content */}
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            {data?.name || "Danushya V"}
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-700 mb-4 font-medium">
            {data?.title || "Aspiring Software Engineer"}
          </p>
          
          <p className="text-lg text-slate-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {data?.summary || "Skilled in software development, data analysis, and IoT solutions. Seeking to contribute to impactful projects in a dynamic, fast-paced team environment."}
          </p>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-6 mb-8 text-slate-600">
            <div className="flex items-center gap-2">
              <Mail size={18} />
              <span>{data?.email || "vdanushya999@gmail.com"}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>{data?.phone || "+91 93436 19502"}</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-12">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => window.open(data?.linkedin || "#", "_blank")}
              className="hover:bg-blue-50 hover:border-blue-200"
            >
              <Linkedin size={20} />
            </Button>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => window.open(data?.github || "#", "_blank")}
              className="hover:bg-gray-50 hover:border-gray-300"
            >
              <Github size={20} />
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button 
              size="lg"
              onClick={() => scrollToSection("#projects")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3"
            >
              View My Work
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={downloadResume}
              className="border-slate-300 hover:bg-slate-50 px-8 py-3"
            >
              Download Resume
            </Button>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce cursor-pointer" onClick={() => scrollToSection("#about")}>
            <ArrowDown size={24} className="text-slate-400 mx-auto" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
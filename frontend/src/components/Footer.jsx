import React from "react";
import { Heart, Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold cursor-pointer" onClick={scrollToTop}>
              Danushya V
            </h3>
            <p className="text-slate-300 leading-relaxed">
              Aspiring Software Engineer passionate about IoT, Machine Learning, and creating innovative solutions 
              that make a difference.
            </p>
            <div className="flex gap-4">
              <a 
                href="mailto:vdanushya999@gmail.com"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a 
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="#"
                className="text-slate-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <nav className="space-y-2">
              {[
                { name: "About", href: "#about" },
                { name: "Skills", href: "#skills" },
                { name: "Projects", href: "#projects" },
                { name: "Experience", href: "#experience" },
                { name: "Education", href: "#education" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    const element = document.querySelector(link.href);
                    if (element) element.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block text-slate-300 hover:text-white transition-colors"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>

          {/* Skills Highlight */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Expertise</h4>
            <div className="space-y-2 text-slate-300">
              <p>• IoT & Smart Systems</p>
              <p>• Machine Learning & AI</p>
              <p>• Full-Stack Development</p>
              <p>• Data Analysis</p>
              <p>• Cybersecurity</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center">
          <p className="text-slate-300 flex items-center justify-center gap-2">
            © {currentYear} Danushya V. Built with <Heart className="w-4 h-4 text-red-500" /> and React.js
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
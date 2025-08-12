import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, GraduationCap } from "lucide-react";

const About = ({ data }) => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get to know more about my background, interests, and what drives me in technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Story */}
          <div className="space-y-6">
            <Card className="border-l-4 border-l-slate-900">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">My Story</h3>
                <p className="text-slate-700 leading-relaxed mb-4">
                  {data?.summary || "Aspiring Engineer Trainee skilled in software development, data analysis, and IoT solutions. Seeking to contribute to impactful projects in a dynamic, fast-paced team environment."}
                </p>
                <p className="text-slate-700 leading-relaxed">
                  I'm passionate about leveraging technology to solve real-world problems, particularly in IoT systems, machine learning, and cybersecurity. My journey has been driven by curiosity and a commitment to continuous learning.
                </p>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <MapPin className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="font-medium text-slate-900">Location</p>
                  <p className="text-slate-600">{data?.location || "Chennai, Tamil Nadu"}</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4 text-center">
                  <GraduationCap className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                  <p className="font-medium text-slate-900">Education</p>
                  <p className="text-slate-600">B.Tech IT (8.9 CGPA)</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Right Column - Quick Stats & Interests */}
          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">What I'm Passionate About</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-900 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-slate-900">IoT & Smart Systems</p>
                      <p className="text-slate-600 text-sm">Building intelligent, connected devices that enhance daily life</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-900 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-slate-900">Machine Learning</p>
                      <p className="text-slate-600 text-sm">Developing AI solutions for cybersecurity and data analysis</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-slate-900 rounded-full mt-2"></div>
                    <div>
                      <p className="font-medium text-slate-900">Full-Stack Development</p>
                      <p className="text-slate-600 text-sm">Creating end-to-end solutions with modern web technologies</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Beyond Technology</h3>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">Community Service</Badge>
                  <Badge variant="secondary">Leadership</Badge>
                  <Badge variant="secondary">Blood Donation</Badge>
                  <Badge variant="secondary">Youth Red Cross</Badge>
                  <Badge variant="secondary">Creative Projects</Badge>
                </div>
                <p className="text-slate-600 text-sm mt-3">
                  I believe in giving back to the community and leading by example, which is why I actively participate in social service activities and mentor fellow students.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
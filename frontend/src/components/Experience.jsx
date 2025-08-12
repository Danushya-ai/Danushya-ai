import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, MapPin, Calendar, Building } from "lucide-react";

const Experience = ({ data }) => {
  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Professional Experience</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            My professional journey and hands-on experience in the tech industry
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {data?.map((experience) => (
            <Card key={experience.id} className="mb-8 hover:shadow-lg transition-shadow duration-300">
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-slate-900 mb-2">
                      {experience.title}
                    </CardTitle>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-slate-600">
                      <div className="flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        <span className="font-medium">{experience.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{experience.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{experience.duration}</span>
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className="bg-blue-100 text-blue-800 border-blue-200 w-fit"
                  >
                    <Briefcase className="w-3 h-3 mr-1" />
                    {experience.type}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="space-y-6">
                  <p className="text-slate-700 text-lg leading-relaxed">
                    {experience.description}
                  </p>

                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Key Responsibilities & Achievements</h4>
                    <ul className="space-y-3">
                      {experience.responsibilities.map((responsibility, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-slate-900 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-slate-700">{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Looking for Opportunities */}
          <Card className="bg-gradient-to-r from-slate-50 to-slate-100 border-2 border-dashed border-slate-300">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-8 h-8 text-slate-600" />
              </div>
              <h3 className="text-2xl font-semibold text-slate-900 mb-4">Open to New Opportunities</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                I'm actively seeking full-time opportunities in software development, IoT engineering, 
                and machine learning roles. Looking to contribute to innovative projects and grow with a dynamic team.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="outline" className="text-slate-700">Software Development</Badge>
                <Badge variant="outline" className="text-slate-700">IoT Engineering</Badge>
                <Badge variant="outline" className="text-slate-700">Machine Learning</Badge>
                <Badge variant="outline" className="text-slate-700">Full-Stack Development</Badge>
                <Badge variant="outline" className="text-slate-700">Data Analysis</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;